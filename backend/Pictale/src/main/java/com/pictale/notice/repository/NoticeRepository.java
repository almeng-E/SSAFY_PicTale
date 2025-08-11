package com.pictale.notice.repository;

import com.pictale.notice.domain.Notice;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NoticeRepository extends JpaRepository<Notice,Long> {
    List<Notice> findByUser_EmailOrderByNoticeTimeDesc(String recipientEmail);
    List<Notice> findByNoticeTextContainingOrderByNoticeTimeDesc(String text);
    List<Notice> findByUser_EmailAndNoticeTextContainingOrderByNoticeTimeDesc(
            String recipientEmail, String text);
    List<Notice> findAllByOrderByNoticeTimeDesc();
}
