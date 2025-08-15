import api from "../config/axiosInstance";
import { endpoints } from "../config/api";

export interface StickerDto {
  stickerId: number;
  stickerImage: string;
}

export interface ReactionBackgroundDto {
  reactionTableUrl: string;
}

export interface AddReactionPayload {
  stickerId: number;
  taleId: number;
  x: number;
  y: number;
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

  async addReaction(payload: AddReactionPayload): Promise<void> {
    await api.post<void>(`${endpoints.reactions}`, payload);
  },
};
