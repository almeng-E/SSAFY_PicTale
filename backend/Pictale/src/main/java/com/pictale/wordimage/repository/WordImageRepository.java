package com.pictale.wordimage.repository;

import com.pictale.wordimage.domain.WordImage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface WordImageRepository extends JpaRepository<WordImage, Long> {

    Optional<WordImage> findByWordImageIdAndUser_UserId(Long wordImageId, Long userId);
    Optional<WordImage>
    findFirstByWord_WordIdAndUser_UserIdOrderByWordImageIdAsc(Long wordId,
                                                              Long userId);
    List<WordImage> findAllByWord_WordIdAndUser_UserIdOrderByWordImageIdAsc(Long wordId, Long userId);

}
