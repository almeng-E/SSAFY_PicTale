import api from "../config/axiosInstance";
import { endpoints } from "../config/api";

export interface ImportTalePayload {
  book: unknown; // 클라이언트가 가진 구조를 그대로 전달
  metadata?: unknown;
}

export interface ImportTaleResponse {
  tale_id?: number;
}

export const StoryService = {
  /**
   * 스토리(책) 본문을 서버에 저장하고 tale-id(PK)를 반환
   */
  async createTale(payload: ImportTalePayload): Promise<number> {
    const response = await api.post<ImportTaleResponse>(
      endpoints.talesImport,
      payload
    );
    const data = response.data;
    console.log(data);
    const taleId = data.tale_id;
    if (typeof taleId !== "number") {
      throw new Error("서버에서 tale-id를 반환하지 않았습니다.");
    }
    return taleId;
  },

  /**
   * tale 커버 이미지 업로드 (multipart/form-data)
   */
  async uploadTaleCover(taleId: number, imageBlob: Blob): Promise<void> {
    const formData = new FormData();
    formData.append("file", imageBlob, `custom-cover_tale-id-${taleId}.png`);
    await api.post<void>(`${endpoints.talesCustomCover}/${taleId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
};
