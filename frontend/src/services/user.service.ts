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
};
