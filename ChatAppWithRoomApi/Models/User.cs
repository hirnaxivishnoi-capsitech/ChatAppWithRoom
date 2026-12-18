using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Bson;
using MongoDB.Driver;

namespace ChatAppWithRoomApi.Models
{
    public class User
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]

        public string Id { get; set; }

        public string Name { get; set; }

        public string Email { get; set; }

        [BsonElement("password")]
        public string PasswordHash { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime LastActiveAt { get; set; } = DateTime.UtcNow;
        [BsonIgnoreIfDefault]
        public bool IsOnline { get; set; } = false;
        [BsonIgnoreIfDefault]
        public string Role { get; set; } = "user";
        [BsonIgnoreIfNull]
        public string? RefreshToken { get; set; }

        public DateTime? RefreshTimeExpiryTime {  get; set; } = DateTime.UtcNow;
    }

}
