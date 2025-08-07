package com.pictale.notice.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.messaging.handler.annotation.Header;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Component;

@Component
public class NoticeEmailConsumer {
    @Autowired
    private JavaMailSender mailSender;

    @KafkaListener(topics = "notice-mail", groupId = "notice_group")
    public void listen(
            @Header("kafka_receivedMessageKey") String userEmail,
            @Payload String noticeText
    ) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(userEmail);
        message.setSubject("📜[PicTale] 알림이 왔습니다! 확인해보세요.");
        message.setText(noticeText);
        mailSender.send(message);
    }
}
