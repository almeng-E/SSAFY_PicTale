import React,{useEffect,useState} from "react";
import OnboardingLayout from "../../components/layouts/OnboardingLayout";
import { Subtitle1, TitleL } from "../../components/atoms/Typography";
import TextButton from "../../components/atoms/TextButton";
import styles from "../../styles/WelcomePage.module.css";
import { UserService } from "../../services/user.service";
import { isLoggedIn as checkLoggedIn } from "../../utils/auth";

const OnboardingCompletePage: React.FC = () => {
    const [nickname, setNickname] = useState<string>("");

    useEffect(() => {
      const loggedIn = checkLoggedIn();
      if (loggedIn) {
        (async () => {
          try {
            const profile = await UserService.getMyProfile();
            setNickname(profile.nickname || "");
          } catch {
            setNickname("");
          }
        })();
      } else {
        setNickname("");
      }
    }, []);
    
  return (
    <OnboardingLayout>
      <div
        className={styles.container}
      >
        <div className={styles.overlay} />
        <div className={styles.content}>
          <TitleL className={styles.title}>PicTale</TitleL>
          <Subtitle1 className={styles.subtitle}>
            { nickname } 이야기 친구, 환영해요! <br />
            그림책 세상으로 들어가볼까요?
          </Subtitle1>
          <TextButton
          label="OK!"
          type="link"
          to="/my/room"
          className={styles.btnGo} />
        </div>
      </div>
    </OnboardingLayout>
  );
};

export default OnboardingCompletePage;
