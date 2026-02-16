import axios from "axios";
import { User } from "../types/user.types";

const API_URL = "http://localhost:3000/users";

export const getUsers = async (): Promise<User[]> => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const createUser = async (data: User): Promise<User> => {
  const res = await axios.post(API_URL, data);
  return res.data;
};

export const updateUser = async (id: number, data: User): Promise<User> => {
  const res = await axios.put(`${API_URL}/${id}`, data);
  return res.data;
};

export const deleteUser = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};
