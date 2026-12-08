using ChatAppWithRoomApi.DTO;
using ChatAppWithRoomApi.Hubs;
using ChatAppWithRoomApi.Models;
using ChatAppWithRoomApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using System.Security.Claims;

namespace ChatAppWithRoomApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class MessageController : ControllerBase
    {
        private readonly MessageService _messageService;

        private readonly ICloudinaryService _cloudinaryService;

        public MessageController(MessageService messageService, ICloudinaryService cloudinaryService)
        {
            _messageService = messageService;
            _cloudinaryService = cloudinaryService;
        }

        [HttpPost("CreateMessage")]

        public async Task<ApiResponse<Message>> CreateMessage([FromBody] Message message)
        {
            var res = new ApiResponse<Message>();

            try
            {
                res.Result = await _messageService.CreateMessageAsync(message);
                res.Message = "Success";
                res.Status = true;

            }
            catch (Exception ex)
            {
                res.Status = false;
                res.Message = ex.Message;
            }

            return res;
        }

        [HttpGet("GetMessagesByRoomId/{roomId}")]
        public async Task<ApiResponse<List<Message>>> GetMessagesByRoomId(string roomId)
        {
            var res = new ApiResponse<List<Message>>();
            try
            {
                res.Result = await _messageService.GetMessagesByRoomIdAsync(roomId);
                res.Message = "Success";
            }
            catch (Exception ex)
            {
                res.Status = false;
                res.Message = ex.Message;
            }
            return res;
        }

        [HttpPost("UploadFile")]

        public async Task<ApiResponse<Message>> UploadFile([FromForm] UploadFile uploadFile,[FromServices] IHubContext<ChatHub> hubContext)
        {
            var res = new ApiResponse<Message>();

            try
            {

                if (uploadFile == null)
                {
                    res.Status = false;
                    res.Message = "No file uploaded";
                    return res;
                }

                var fileUrl = await _cloudinaryService.UploadFileAsync(uploadFile.File);

                var message = new Message
                {
                    SenderId = new IDNameModel { Id = uploadFile.UserId, Name = uploadFile.UserName },
                    RoomId = new IDNameModel { Id = uploadFile.RoomId, Name = uploadFile.RoomName },
                    FileUrl = fileUrl,
                    FileName = uploadFile.File.FileName,
                    MessageType = uploadFile.File.ContentType.StartsWith("image/") ? MessageType.Image : MessageType.File

                };

                res.Result = await _messageService.CreateMessageAsync(message);
                res.Message = "File uploaded successfully!";
                await hubContext.Clients.Group(uploadFile.RoomId)
           .SendAsync("ReceiveMessage", uploadFile.RoomId, uploadFile.UserId, uploadFile.UserName, message, message.CreatedAt);

            }
            catch (Exception ex)
            {
                res.Status = false;
                res.Message = ex.Message;
            }

            return res;
        }

        [HttpDelete("{messageId}")]
        public async Task<ApiResponse<bool>> DeleteMessage( string messageId,[FromServices] IHubContext<ChatHub> hubContext)
        {
            var res = new ApiResponse<bool>();
            try
            {
                // Use whichever claim your JWT puts the user id in
                var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

                var message = await _messageService.GetMessageByIdAsync(messageId);
                if (message == null)
                {
                    res.Status = false;
                    res.Message = "Message not found";
                    return res;
                }

                if (message.SenderId.Id != currentUserId)
                {
                    res.Status = false;
                    res.Message = "You can only delete your own messages";
                    return res;
                }

                res.Result = await _messageService.DeleteMessageAsync(messageId);
                res.Message = "Deleted";

                await hubContext.Clients.Group(message.RoomId.Id).SendAsync("MessageDeleted", message.RoomId.Id, messageId);
            }
            catch (Exception ex)
            {
                res.Status = false;
                res.Message = ex.Message ?? "Something went wrong";
            }
            return res;
        }

        [HttpPost("Edit/{messageId}")]
        public async Task<ApiResponse<bool>> EditMessage( string messageId, [FromBody] EditMessageDto dto, [FromServices] IHubContext<ChatHub> hubContext)
        {
            var res = new ApiResponse<bool>();
            try
            {
                var content = dto.Content?.Trim();
                if (string.IsNullOrEmpty(content))
                {
                    res.Status = false;
                    res.Message = "Message cannot be empty";
                    return res;
                }

                var message = await _messageService.GetMessageByIdAsync(messageId);
                if (message == null)
                {
                    res.Status = false;
                    res.Message = "Message not found";
                    return res;
                }

                var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
                if (message.SenderId.Id != currentUserId)
                {
                    res.Status = false;
                    res.Message = "You can only edit your own messages";
                    return res;
                }

                if (message.MessageType != MessageType.Text)
                {
                    res.Status = false;
                    res.Message = "Only text messages can be edited";
                    return res;
                }

                var editedAt = DateTime.UtcNow;
                res.Result = await _messageService.EditMessageAsync(messageId, content, editedAt);
                res.Status = true;
                res.Message = "Message edited";

                await hubContext.Clients.Group(message.RoomId.Id)
                    .SendAsync("MessageEdited", message.RoomId.Id, messageId, content, editedAt);
            }
            catch (Exception ex)
            {
                res.Status = false;
                res.Message = ex.Message ?? "Something went wrong";
            }
            return res;
        }
    }
}
