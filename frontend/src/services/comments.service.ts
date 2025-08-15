import api from "../config/axiosInstance";
import { endpoints } from "../config/api";

export interface StickerDto {
  stickerId: number;
  stickerImage: string;
}

export interface ReactionBackgroundDto {
  reactionTableUrl: string;
}

export const CommentsService = {
  async getStickers(): Promise<StickerDto[]> {
    const res = await api.get<StickerDto[]>(endpoints.stickers);
    return res.data;
  },

  async getReactionBackground(taleId: number): Promise<string | null> {
    const res = await api.get<ReactionBackgroundDto>(
      `${endpoints.reactions}/${taleId}`
    );
    return res.data?.reactionTableUrl ?? null;
  },
};
