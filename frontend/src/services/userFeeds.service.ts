import api from "../config/axiosInstance";
import type { FetchTalesParams, TalesPageResponse } from "./myFeed.service";

export const fetchUserTalesByNickname = (
  nickname: string,
  params: FetchTalesParams
) => {
  const safe = encodeURIComponent(nickname);
  return api.get<TalesPageResponse>(`/tales/users/nickname/${safe}`, {
    params,
  });
};
