package com.pictale.bookmark.repository;

import com.pictale.bookmark.domain.Bookmark;
import com.pictale.bookmark.domain.BookmarkId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookmarkRepository extends JpaRepository<Bookmark, BookmarkId> {


    boolean existsByUserUserIdAndTaleTaleId(Long userId, Long taleId);
    void deleteByUserUserIdAndTaleTaleId(Long userId, Long taleId);
    List<Bookmark> findAllByUserUserId(Long userId);
}
