import { get, post, remove, update } from "../utils"

export const getUsers = async () => {
  const data = await get(`users`)
  return data
}
export const getUserById = async (userId) => {
  const data = await get(`users?id=${userId}`)
  return data
}

export const addUser = async (value) => {
  const data = await post(`users`, value);
  return data
}

export const updateRelationship = async (userId, value) => {
  const data = await update(`users/${userId}`, value);
  return data
}
export const deleteUser = async (userId) => {
  const data = await remove(`users/${userId}`);
  return data
}