import api from "../config/axiosInstance";
import { endpoints } from "../config/api";

export interface FollowUserDto {
  email: string;
  nickname: string;
}

export const FollowsService = {
  async getMyFollowings(): Promise<FollowUserDto[]> {
    const res = await api.get<FollowUserDto[]>(endpoints.follows);
    return res.data;
  },

  async follow(nickname: string): Promise<void> {
    await api.post(endpoints.follows, { followNickname: nickname });
  },

  async unfollow(nickname: string): Promise<void> {
    // axios delete with JSON body must use { data }
    await api.delete(endpoints.follows, { data: { followNickname: nickname } });
  },
};
