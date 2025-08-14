package com.pictale.bookmark.repository;

import com.pictale.bookmark.domain.Bookmark;
import com.pictale.bookmark.domain.BookmarkId;
import com.pictale.bookmark.dto.response.BookmarkedListResponseDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface BookmarkRepository extends JpaRepository<Bookmark, BookmarkId> {

    boolean existsByUserUserIdAndTaleTaleId(Long userId, Long taleId);
    void deleteByUserUserIdAndTaleTaleId(Long userId, Long taleId);

    // 최신순
    @Query("""
        SELECT new com.pictale.bookmark.dto.response.BookmarkedListResponseDto(
            t.taleTitle, t.taleCover, t.publish, t.taleSummary, t.taleDate,
            s.subjectName, u.nickname, t.taleId
        )
        FROM Bookmark b
        JOIN b.tale t
        JOIN t.subject s
        JOIN t.user u
        WHERE b.user.email = :email
          AND t.publish = true
          AND t.taleState = true
          AND (:subjectId = 0 OR t.subject.subjectId = :subjectId)
        ORDER BY t.taleDate DESC
    """)
    Page<BookmarkedListResponseDto> findMyBookmarksLatest(@Param("email") String email,
                                                          @Param("subjectId") Long subjectId,
                                                          Pageable pageable);

    // 인기순
    @Query("""
        SELECT new com.pictale.bookmark.dto.response.BookmarkedListResponseDto(
            t.taleTitle, t.taleCover, t.publish, t.taleSummary, t.taleDate,
            s.subjectName, u.nickname, t.taleId
        )
        FROM Bookmark b
        JOIN b.tale t
        JOIN t.subject s
        JOIN t.user u
        WHERE b.user.email = :email
          AND t.publish = true
          AND t.taleState = true
          AND (:subjectId = 0 OR s.subjectId = :subjectId)
        ORDER BY t.reactionCount DESC
    """)
    Page<BookmarkedListResponseDto> findMyBookmarksPopular(@Param("email") String email,
                                                           @Param("subjectId") Long subjectId,
                                                           Pageable pageable);
}
