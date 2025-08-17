import { useEffect, useState } from "react";
import { UserService, type MyProfileDTO } from "../services/user.service";

export function useMyProfile() {
  const [profile, setProfile] = useState<MyProfileDTO | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    UserService.getMyProfile()
      .then(setProfile)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const updateProfileImage = async (file: File) => {
    await UserService.updateProfileImage(file);
    // 이미지 변경 후 재조회
    const updated = await UserService.getMyProfile();
    setProfile(updated);
  };

  return { profile, loading, error, updateProfileImage };
}
