import { useNotification } from "../../contexts/NotificationProvider";

export const openOAuthPopup = (url: string, name = "OAuthLogin", width = 500, height = 600) => {
  const left = window.screen.width / 2 - width / 2;
  const top = window.screen.height / 2 - height / 2;
  const {addNotification} = useNotification();

  const popup = window.open(
    url,
    name,
    `width=${width},height=${height},top=${top},left=${left}`
  );

  if (!popup) {
    addNotification("팝업 차단을 해제해주세요.");
    return null;
  }

  return popup;
};