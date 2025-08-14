package com.pictale.bookmark.controller;

import com.pictale.bookmark.dto.request.BookmarkRequestDto;
import com.pictale.bookmark.dto.response.BookmarkedListResponseDto;
import com.pictale.bookmark.service.BookmarkService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@AllArgsConstructor
@RequestMapping("/bookmarks")
@Tag(name = "Bookmark API", description = "북마크 API")
public class BookmarkController {
    private final BookmarkService bookmarkService;

    @PostMapping
    @Operation(
            summary = "동화 북마크 추가",
            description = "사용자가 특정 동화를 북마크합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "북마크가 완료 되었습니다."),
                    @ApiResponse(responseCode = "401", description = "인증 실패")
            }
    )
    public ResponseEntity<?> doBookmark(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody @Valid BookmarkRequestDto bookmarkRequestDto
            ){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("인증된 사용자가 아닙니다.");
        }
        String email = userDetails.getUsername();
        bookmarkService.doBookmark(email,bookmarkRequestDto);
        return ResponseEntity.ok("북마크가 완료 되었습니다.");
    }

    @DeleteMapping
    @Operation(
            summary = "동화 북마크 삭제",
            description = "사용자가 특정 동화의 북마크를 삭제합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "북마크 삭제 완료"),
                    @ApiResponse(responseCode = "401", description = "인증 실패")
            }
    )
    public ResponseEntity<?> deleteBookmark(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody @Valid BookmarkRequestDto bookmarkRequestDto
    ){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("인증된 사용자가 아닙니다.");
        }
        String email = userDetails.getUsername();
        bookmarkService.deleteBookmark(email,bookmarkRequestDto);
        return ResponseEntity.ok("북마크 삭제가 완료되었습니다.");
    }

    @GetMapping
    @Operation(
            summary = "북마크한 동화 목록 조회",
            description = "사용자가 북마크한 모든 동화를 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "북마크 목록 조회 성공",
                            content = @Content(schema = @Schema(implementation = BookmarkedListResponseDto.class))
                    ),
                    @ApiResponse(responseCode = "401", description = "인증 실패")
            }
    )
    public ResponseEntity<?> getAllBookmarked(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam(defaultValue = "latest") String sort,
            @RequestParam(name = "subject_id", defaultValue = "0") Long subjectId,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "4") int size
    ){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("인증된 사용자가 아닙니다.");
        }

        Pageable pageable = PageRequest.of(Math.max(0, page - 1), size);
        String email = userDetails.getUsername();
        Page<BookmarkedListResponseDto> tales = bookmarkService.getAllBookmarked(email, sort, subjectId, pageable);
        return ResponseEntity.ok(tales);
    }
}
