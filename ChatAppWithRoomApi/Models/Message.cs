using MongoDB.Bson;
using MongoDB.Driver;
using MongoDB.Bson.Serialization.Attributes;

namespace ChatAppWithRoomApi.Models
{
    public class Message : IEntity
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string Id { get; set; }

        public IDNameModel SenderId { get; set; }

        public IDNameModel RoomId { get; set; }
        [BsonIgnoreIfNull]
        public string? Content { get; set; }
        [BsonIgnoreIfDefault]
        public MessageType MessageType { get; set; } = MessageType.Text;

        [BsonIgnoreIfNull]
        public string? FileUrl { get; set; }

        [BsonIgnoreIfNull]
        public string? FileName { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        [BsonIgnoreIfDefault]
        public bool IsDeleted { get; set; } = false;
        [BsonIgnoreIfDefault]
        public bool IsEdited { get; set; }
         [BsonIgnoreIfNull]
        public DateTime? EditedAt { get; set; }
    }

}

public enum MessageType
{
    Undefined,
    Text,
    Image,
    File,
    System
}