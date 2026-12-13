
import api from "./api";

// Get all rooms (Admin use)
export const getRooms = async () => {
  const response = await api.get("/rooms");
  return response.data;
};

// Get single room
export const getRoomById = async (id) => {
  const response = await api.get(`/rooms/${id}`);
  return response.data;
};

// Get public room availability
export const getPublicRoomAvailability = async () => {
  const response = await api.get("/rooms/availability");
  return response.data;
};

// Update room availability (Admin / Superadmin)
export const updateRoomAvailability = async (id, vacantCount) => {
  const response = await api.patch(`/rooms/${id}/availability`, {
    vacantCount: Number(vacantCount),
  });

  return response.data;
};

// Create room
export const createRoom = async (roomData) => {
  const response = await api.post("/rooms", roomData);
  return response.data;
};

// Update room details
export const updateRoom = async (id, roomData) => {
  const response = await api.patch(`/rooms/${id}`, roomData);
  return response.data;
};

// Delete room
export const deleteRoom = async (id) => {
  const response = await api.delete(`/rooms/${id}`);
  return response.data;
};
