import { useNavigate } from "react-router-dom";
import { useSelection } from "./useSelection";
import { useBook } from "./useBook";
import { useNotification } from "../contexts/NotificationProvider";

/**
 * 전체 스토리 작성 상태를 초기화하고 처음부터 시작할 수 있게 하는 훅
 */
export const useResetStory = () => {
  const navigate = useNavigate();
  const selection = useSelection();
  const book = useBook();
  const {addNotification} = useNotification();

  const resetStory = () => {
    // 확인 다이얼로그
    const confirmed = window.confirm(
      "작성 중인 스토리를 모두 삭제하고 처음부터 시작하시겠습니까?\n\n이 작업은 되돌릴 수 없습니다."
    );

    if (!confirmed) return;

    try {
      // 1. 선택 상태 초기화 (Selection Provider)
      selection.clearSelections();

      // 2. 책 상태 초기화 (Book Provider)
      book.clearBook();

      // 3. 첫 페이지로 이동
      navigate("/story/select/subject", { replace: true });

      console.log("🔄 스토리 작성 상태가 완전히 초기화되었습니다.");
    } catch (error) {
      console.error("스토리 초기화 중 오류 발생:", error);
      addNotification("초기화 중 오류가 발생했습니다. 페이지를 새로고침 해주세요.");
    }
  };

  return { resetStory };
};
