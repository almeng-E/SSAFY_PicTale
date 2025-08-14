package com.pictale.bookmark.service;

import com.pictale.bookmark.dto.request.BookmarkRequestDto;
import com.pictale.bookmark.dto.response.BookmarkedListResponseDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface BookmarkService {
    void doBookmark(String email, BookmarkRequestDto bookmarkRequestDto);

    void deleteBookmark(String email, BookmarkRequestDto bookmarkRequestDto);

    Page<BookmarkedListResponseDto> getAllBookmarked(String email, String sort, Long subjectId, Pageable pageable);
}
