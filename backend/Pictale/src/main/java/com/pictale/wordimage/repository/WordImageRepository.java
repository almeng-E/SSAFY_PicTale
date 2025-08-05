package com.pictale.wordimage.repository;

import com.pictale.wordimage.domain.WordImage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface WordImageRepository extends JpaRepository<WordImage, Long> {
    Optional<WordImage> findByWordImageIdAndUser_UserId(Long wordImageId, Long userId);
}
