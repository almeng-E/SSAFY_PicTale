import { useState } from "react";
import { checkNicknameDuplicate } from "../services/login.service";

export const useCheckNickname = () => {
  const [loading, setLoading] = useState(false);
  const [isDuplicate, setIsDuplicate] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);

  const execute = async (nickname: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await checkNicknameDuplicate(nickname);
      setIsDuplicate(result);
      return result;
    } catch (err: any) {
      setError(err.message || "중복 확인 실패");
      setIsDuplicate(null);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { execute, loading, isDuplicate, error };
};
