package com.pictale.notice.controller;

import com.pictale.notice.domain.Notice;
import com.pictale.notice.dto.request.NoticeCreateRequestDto;
import com.pictale.notice.dto.request.NoticeDeleteRequestDto;
import com.pictale.notice.dto.response.NoticeResponseDto;
import com.pictale.notice.service.NoticeService;
import com.pictale.notice.sse.SseEmitterManager;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.Parameters;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notices")
@RequiredArgsConstructor
@Tag(name = "Notice API", description = "알림 API")
public class NoticeController {
    private final NoticeService noticeService;
    private final SseEmitterManager emitterManager;

    @PostMapping
    @Operation(
            summary = "알림 추가",
            description = "관리자가 사용자에게 알림을 보냅니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "알림 성공")
            }
    )
    public ResponseEntity<?> create(@RequestBody NoticeCreateRequestDto request){
        Notice saved = noticeService.createNotice(request);
        return ResponseEntity.ok("알림 성공");
    }

    @GetMapping("/search")
    @Operation(
            summary = "알림 검색",
            description = "사용자 이메일과(또는) 텍스트로 알림을 검색합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "검색 성공",
                            content = @Content(
                                    mediaType = "application/json",
                                    array = @ArraySchema(schema = @Schema
                                            (implementation = NoticeResponseDto.class))
                            )
                    )
            }
    )
    @Parameters({
            @Parameter(name = "userEmail", description = "사용자 이메일", example = "test@test.com"),
            @Parameter(name = "text", description = "알림 텍스트(검색어)", example = "그림")
    })
    public ResponseEntity<List<NoticeResponseDto>> search(
            @RequestParam(value = "userEmail", required = false) String userEmail,
            @RequestParam(value = "text", required = false) String text
    ) {
        List<NoticeResponseDto> result = noticeService.searchNotices(userEmail, text);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/{noticeId}")
    @Operation(
            summary = "알림 단건 조회",
            description = "알림 ID로 단건 알림을 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "조회 성공",
                            content = @Content(
                                    mediaType = "application/json",
                                    schema = @Schema(implementation = NoticeResponseDto.class) // DTO로 바꾸면 NoticeResponseDto.class
                            )
                    )
            }
    )
    @Parameter(name = "noticeId", description = "알림 ID", example = "1", required = true)
    public ResponseEntity<NoticeResponseDto> get(
            @PathVariable Long noticeId
    ) {
        return ResponseEntity.ok(noticeService.getNotice(noticeId));
    }


    @GetMapping
    @Operation(
            summary = "알림 조회",
            description = "로그인한 사용자의 알림을 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "검색 성공",
                            content = @Content(
                                    mediaType = "application/json",
                                    array = @ArraySchema(schema = @Schema
                                            (implementation = NoticeResponseDto.class))
                            )
                    )
            }
    )
    public ResponseEntity<List<NoticeResponseDto>> getNotice(
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        List<NoticeResponseDto> result = noticeService.getNotice(userDetails.getUsername());
        return ResponseEntity.ok(result);
    }

    @DeleteMapping
    @Operation(
            summary = "알림 삭제",
            description = "로그인한 사용자의 알림을 삭제."
    )
    public ResponseEntity<?> deleteNotice(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody NoticeDeleteRequestDto noticeDeleteRequestDto
    ) {
        noticeService.deleteNotice(noticeDeleteRequestDto, userDetails.getUsername());
        return ResponseEntity.ok("알림을 삭제했습니다");
    }

}
