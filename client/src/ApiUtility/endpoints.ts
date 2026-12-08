export const API_ORIGIN =
  import.meta.env.VITE_API_URL || "https://localhost:7004";
export const HUB_URL =
  import.meta.env.VITE_HUB_URL || "https://localhost:7004/chatHub";
const BASE_URL = `${API_ORIGIN}/api`;
export const endpoints = {
  auth: {
    login: `${BASE_URL}/Auth/login`,
    register: `${BASE_URL}/Auth/register`,
  },
  users: {
    getUserById : `${BASE_URL}/User`,
    updateUser : `${BASE_URL}/User`,
    changePassword : `${BASE_URL}/User/ChangePassword`
  },
  rooms :{
    createRoom: `${BASE_URL}/Room/CreateRoom`,
    getAllRooms : `${BASE_URL}/Room/GetAllRooms`,
    getYourRooms : `${BASE_URL}/Room/GetYourRooms`,
    getAvaliableRooms : `${BASE_URL}/Room/GetAvaliableRooms`,
    joinRoom: `${BASE_URL}/Room/JoinRoom`,
    deleteRoom:`${BASE_URL}/Room/DeleteRoom`,
  },
  message:{
    createMessage:`${BASE_URL}/Message/CreateMessage`,
    getMessagesByRoomId:`${BASE_URL}/Message/GetMessagesByRoomId`,
    uploadFime:`${BASE_URL}/Message/UploadFile`,
    deleteMessage:`${BASE_URL}/Message`,
    editMessage:`${BASE_URL}/Message/Edit`
  }
};