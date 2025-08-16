package com.pictale.notice.service;

import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.notice.domain.Notice;
import com.pictale.notice.dto.request.NoticeCreateRequestDto;
import com.pictale.notice.dto.request.NoticeDeleteRequestDto;
import com.pictale.notice.dto.response.NoticeResponseDto;
import com.pictale.notice.repository.NoticeRepository;
import com.pictale.notice.sse.SseEmitterManager;
import com.pictale.user.domain.User;
import com.pictale.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Service
@Transactional
@RequiredArgsConstructor
public class NoticeServiceImpl implements NoticeService {
    private final NoticeRepository noticeRepository;
    private final UserRepository userRepository;
    private final KafkaTemplate<String, String> kafkaTemplate;
    private final SseEmitterManager emitterManager;

    @Override
    public Notice createNotice(NoticeCreateRequestDto request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(UserNotFoundException::new);

        Notice notice = new Notice(
                null,
                request.getNoticeText(),
                user,
                LocalDateTime.now()
        );
        Notice saved = noticeRepository.save(notice);

        String text  = saved.getNoticeText();
        String TOPIC = "notice-mail";
        kafkaTemplate.send(TOPIC,                // 토픽
                user.getEmail(),                // 메시지 키로 이메일
                text);
        return saved;
    }

    @Override
    public NoticeResponseDto getNotice(Long id) {
        Notice notice =  noticeRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Notice not found: " + id));
        return NoticeResponseDto.of(notice);
    }

    @Override
    public List<NoticeResponseDto> searchNotices(String recipientEmail, String text) {
        List<Notice> notices;

        boolean hasEmail = recipientEmail != null && !recipientEmail.isBlank();
        boolean hasText  = text != null && !text.isBlank();

        if (hasEmail && hasText) {
            notices = noticeRepository
                    .findByUser_EmailAndNoticeTextContainingOrderByNoticeTimeDesc(recipientEmail, text);
        } else if (hasEmail) {
            notices = noticeRepository
                    .findByUser_EmailOrderByNoticeTimeDesc(recipientEmail);
        } else if (hasText) {
            notices = noticeRepository
                    .findByNoticeTextContainingOrderByNoticeTimeDesc(text);
        } else {
            notices = noticeRepository.findAllByOrderByNoticeTimeDesc();
        }

        return notices.stream()
                .map(n -> new NoticeResponseDto(
                        n.getNoticeId(),
                        n.getNoticeText(),
                        n.getUser().getEmail(),
                        n.getNoticeTime()
                ))
                .collect(Collectors.toList());
    }

    @Override
    public List<NoticeResponseDto> getNotice(String recipientEmail) {
        List<Notice> notices = noticeRepository
                .findByUser_EmailOrderByNoticeTimeDesc(recipientEmail);

        return notices.stream()
                .map(n -> new NoticeResponseDto(
                        n.getNoticeId(),
                        n.getNoticeText(),
                        n.getUser().getEmail(),
                        n.getNoticeTime()
                ))
                .collect(Collectors.toList());
    }

    @Override
    public void deleteNotice(NoticeDeleteRequestDto noticeDeleteRequestDto, String userEmail) {
        Notice notice = noticeRepository.getReferenceById(noticeDeleteRequestDto.getNoticeId());
        if(!Objects.equals(userEmail, notice.getUser().getEmail())){
            throw new IllegalArgumentException("자신의 알림만 지울 수 있습니다.");
        }
        noticeRepository.delete(notice);
    }

}
