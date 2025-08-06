package com.pictale.notice.controller;

import com.pictale.notice.domain.Notice;
import com.pictale.notice.dto.request.NoticeCreateRequestDto;
import com.pictale.notice.dto.response.NoticeResponseDto;
import com.pictale.notice.service.NoticeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/notices")
@RequiredArgsConstructor
public class NoticeController {
    private final NoticeService noticeService;

    @PostMapping
    public ResponseEntity<?> create(@RequestBody NoticeCreateRequestDto request){
        Notice saved = noticeService.createNotice(request);
        return ResponseEntity.ok("알림 성공");
    }

    @GetMapping
    public ResponseEntity<List<NoticeResponseDto>> search(
            @RequestParam(value = "userEmail", required = false) String userEmail,
            @RequestParam(value = "text", required = false) String text
    ) {
        List<NoticeResponseDto> result = noticeService.searchNotices(userEmail, text);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Notice> get(@PathVariable Long id) {
        return ResponseEntity.ok(noticeService.getNotice(id));
    }

}
