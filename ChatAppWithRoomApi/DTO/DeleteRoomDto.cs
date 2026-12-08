namespace ChatAppWithRoomApi.DTO
{
    public class DeleteRoomDto
    {
        public string roomId { get; set; }
        public string userId { get; set; }
    }
    public class EditMessageDto
    {
        public string Content { get; set; } = "";
    }
}
