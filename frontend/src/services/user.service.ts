import api from "../config/axiosInstance";
import { endpoints } from "../config/api";

export interface MyProfileDTO {
  userName: string;
  nickname: string;
  profileImage: string;
  birthday: string;
  state: boolean;
  followerCount: number;
  taleCount: number;
}

export interface UpdateUserRequest {
  userName: string;
  birthday: string; // YYYY-MM-DD
  nickname: string;
}

export const UserService = {
  async getMyProfile(): Promise<MyProfileDTO> {
    const res = await api.get<MyProfileDTO>(endpoints.users + "/mypage");
    return res.data;
  },

  async getUserProfileByNickname(nickname: string): Promise<MyProfileDTO> {
    const safe = encodeURIComponent(nickname);
    const res = await api.get<MyProfileDTO>(
      `${endpoints.users}/nickname/${safe}`
    );
    return res.data;
  },

  async updateProfileImage(file: File): Promise<void> {
    const formData = new FormData();
    formData.append("file", file);
    await api.put(endpoints.users + "/profile-image", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  async checkNickname(nickname: string): Promise<boolean> {
    const res = await api.post<boolean>(`${endpoints.users}/check-nickname`, {
      nickname,
    });
    return res.data;
  },

  async updateUser(payload: UpdateUserRequest): Promise<void> {
    await api.put(`${endpoints.users}`, payload);
  },

  async deleteUser(): Promise<void> {
    await api.delete(`${endpoints.users}`);
  },
};
