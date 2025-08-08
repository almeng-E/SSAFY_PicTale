package com.pictale.bookmark.controller;

import com.pictale.bookmark.dto.request.BookmarkRequestDto;
import com.pictale.bookmark.dto.response.BookmarkedListResponseDto;
import com.pictale.bookmark.service.BookmarkService;
import lombok.AllArgsConstructor;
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
public class BookmarkController {
    private final BookmarkService bookmarkService;

    @PostMapping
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
    public ResponseEntity<?> getAllBookmarked(
            @AuthenticationPrincipal UserDetails userDetails
    ){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("인증된 사용자가 아닙니다.");
        }

        String email = userDetails.getUsername();
        List<BookmarkedListResponseDto> tales = bookmarkService.getAllBookmarked(email);
        return ResponseEntity.ok(tales);
    }
}
