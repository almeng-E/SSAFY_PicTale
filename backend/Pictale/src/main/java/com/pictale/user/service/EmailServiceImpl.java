package com.pictale.user.service;

import com.pictale.user.domain.EmailToken;
import com.pictale.user.dto.request.EmailVerificationRequestDto;
import com.pictale.user.exception.*;
import com.pictale.user.repository.EmailVerificationTokenRepository;
import com.pictale.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class EmailServiceImpl implements EmailService{
    private final JavaMailSender mailSender;
    private final EmailVerificationTokenRepository emailVerificationTokenRepository;
    private final UserRepository userRepository;
    @Override
    public void sendVerificationEmail(String email) {

        if (userRepository.findByEmail(email).isPresent()) {
            throw new EmailAlreadyExistsException();
        }

        String sendedEmailToken = UUID.randomUUID().toString().substring(0,6);
        String subject = "📜[PicTale]이메일 인증 코드입니다.";
        String message = "안녕하세요!\n\n인증 코드는 아래와 같습니다:\n\n" + sendedEmailToken + "\n\n5분 이내에 입력해주세요.";

        SimpleMailMessage mailMessage = new SimpleMailMessage();

        mailMessage.setTo(email);
        mailMessage.setSubject(subject);
        mailMessage.setText(message);

        try {
            mailSender.send(mailMessage);
        } catch (MailException e) {
            throw new EmailSendFailedException();
        }

        EmailToken emailToken = new EmailToken(email,sendedEmailToken);
        emailVerificationTokenRepository.save(emailToken);
    }

    @Override
    public void verifyEmailToken(EmailVerificationRequestDto emailVerificationRequestDto) {
        EmailToken sendedEmailToken = emailVerificationTokenRepository.findByEmail(emailVerificationRequestDto.getEmail())
                .orElseThrow(EmailNotRequestedException::new);

        System.out.println(sendedEmailToken.getToken());
        System.out.println(emailVerificationRequestDto.getToken());

        if (!sendedEmailToken.getToken().equals(emailVerificationRequestDto.getToken())) {
            throw new InvalidEmailVerificationTokenException();
        }
    }

    @Override
    public void verifyResetPassword(String email, String password) {

        String subject = "📜[PicTale] 재설정 비밀번호 안내 드립니다.";
        String message = "안녕하세요! Pictale입니다.\n\n바뀐 비밀번호는 아래와 같습니다:\n\n" + password + "\n\n재설정된 비밀번호로 로그인해주세요!";

        SimpleMailMessage mailMessage = new SimpleMailMessage();

        mailMessage.setTo(email);
        mailMessage.setSubject(subject);
        mailMessage.setText(message);

        try {
            mailSender.send(mailMessage);
        } catch (MailException e) {
            throw new EmailSendFailedException();
        }
    }

    @Override
    public void sendVerificationResetPassword(String email) {

        if (userRepository.findByEmail(email).isEmpty()) {
            throw new EmailNotExistsException();
        }

        String sendedEmailToken = UUID.randomUUID().toString().substring(0,6);
        String subject = "📜[PicTale]이메일 인증 코드입니다.";
        String message = "안녕하세요!\n\n인증 코드는 아래와 같습니다:\n\n" + sendedEmailToken + "\n\n5분 이내에 입력해주세요.";

        SimpleMailMessage mailMessage = new SimpleMailMessage();

        mailMessage.setTo(email);
        mailMessage.setSubject(subject);
        mailMessage.setText(message);

        try {
            mailSender.send(mailMessage);
        } catch (MailException e) {
            throw new EmailSendFailedException();
        }

        EmailToken emailToken = new EmailToken(email,sendedEmailToken);
        emailVerificationTokenRepository.save(emailToken);
    }

}
