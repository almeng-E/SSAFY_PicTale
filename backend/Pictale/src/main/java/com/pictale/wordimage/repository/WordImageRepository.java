package com.pictale.wordimage.repository;

import com.pictale.wordimage.domain.WordImage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface WordImageRepository extends JpaRepository<WordImage, Long> {
    @Query("SELECT COALESCE(MAX(wi.wordImgSeq), 0) "
            + "FROM WordImage wi "
            + "WHERE wi.user.userId = :userId AND wi.word.wordId = :wordId")
    Long findMaxSeqByUserIdAndWordId(@Param("userId") Long userId,
                                     @Param("wordId") Long wordId);

    List<WordImage> findAllByWord_WordIdOrderByWordImgSeqAsc(Long wordId);

    Optional<WordImage> findFirstByWord_WordIdAndUser_UserIdOrderByWordImgSeqAsc(
            Long wordId, Long userId
    );
}
