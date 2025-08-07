package com.pictale.bookmark.service;

import com.pictale.bookmark.dto.request.BookmarkRequestDto;
import com.pictale.bookmark.dto.response.BookmarkedListResponseDto;

import java.util.List;

public interface BookmarkService {
    void doBookmark(String email, BookmarkRequestDto bookmarkRequestDto);

    void deleteBookmark(String email, BookmarkRequestDto bookmarkRequestDto);

    List<BookmarkedListResponseDto> getAllBookmarked(String email);
}
