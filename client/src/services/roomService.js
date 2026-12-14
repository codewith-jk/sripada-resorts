
import api from "./api";

// Get all rooms
export const getRooms = async () => {
  const response = await api.get("/rooms");
  return response.data;
};

// Get room details by ID
export const getRoomById = async (roomId) => {
  const response = await api.get(`/rooms/${roomId}`);
  return response.data;
};

// Get current room availability
export const getRoomAvailability = async () => {
  const response = await api.get("/rooms/availability");
  return response.data;
};
