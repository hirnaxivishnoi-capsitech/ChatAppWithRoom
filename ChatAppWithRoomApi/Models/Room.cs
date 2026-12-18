using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Driver;

namespace ChatAppWithRoomApi.Models
{
    public class Room 
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]

        public string? Id { get; set; }
        public string Name { get; set; }
       [BsonIgnoreIfDefault]
        public bool IsPrivate { get; set; }
        [BsonIgnoreIfNull]
        public string? Password { get; set; }
        [BsonIgnoreIfNull]
        public string? Description { get; set; }

       // [BsonRepresentation(BsonType.ObjectId)]
        public IDNameModel? CreatedBy { get; set; }
        public List<IDNameModel>? Members { get; set; } = new List<IDNameModel>();

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        [BsonIgnoreIfDefault]
        public bool isDeleted { get; set; } = false;
        [BsonIgnoreIfNull]
        public string? RoomImage { get; set; } 
    }

   
}
