package com.pictale.tale.repository;

import com.pictale.tale.dto.response.TaleListResponseDto;
import com.pictale.tale.domain.Tale;

import com.pictale.tale.dto.response.TaleResponseDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface TaleRepository extends JpaRepository<Tale, Long> {

    // 최신순
    @Query("""
        SELECT new com.pictale.tale.dto.response.TaleListResponseDto(
            t.taleId, t.taleTitle, t.taleCover, t.publish, t.taleSummary,
            t.taleDate, s.subjectName, u.nickname
        )
        FROM Tale t
        JOIN t.subject s
        JOIN t.user u
        WHERE t.publish = true
        AND t.taleState = true
        AND (:subjectId = 0 OR t.subject.subjectId = :subjectId)
        ORDER BY t.taleDate DESC
        """)
    Page<TaleListResponseDto> findLatestTales(@Param("subjectId") Long subjectId, Pageable pageable);

    // 인기순
    @Query("""
        SELECT new com.pictale.tale.dto.response.TaleListResponseDto(
            t.taleId, t.taleTitle, t.taleCover, t.publish, t.taleSummary,
            t.taleDate, s.subjectName, u.nickname
        )
        FROM Tale t
        JOIN t.subject s
        JOIN t.user u
        WHERE t.publish = true
        AND t.taleState = true
        AND (:subjectId = 0 OR t.subject.subjectId = :subjectId)
        ORDER BY t.reactionCount DESC
        """)
    Page<TaleListResponseDto> findPopularTales(@Param("subjectId") Long subjectId, Pageable pageable);

    // 친구책
    @Query("""
        SELECT new com.pictale.tale.dto.response.TaleListResponseDto(
            t.taleId, t.taleTitle, t.taleCover, t.publish, t.taleSummary,
            t.taleDate, s.subjectName, u.nickname
        )
        FROM Tale t
        JOIN t.subject s
        JOIN t.user u
        WHERE t.publish = true
        AND t.taleState = true
        AND (:subjectId = 0 OR t.subject.subjectId = :subjectId)
        AND t.user.userId IN (
            SELECT f.followee.userId FROM Follow f WHERE f.follower.userId = :userId
        )
        ORDER BY t.taleDate DESC
        """)
    Page<TaleListResponseDto> findFollowingTales(@Param("subjectId") Long subjectId, @Param("userId") Long userId, Pageable pageable);

    @Query("""
        SELECT new com.pictale.tale.dto.response.TaleResponseDto(
            t.taleId, t.taleTitle, t.taleCover, t.customCover, t.publish,
            t.taleSummary, t.taleDate, s.subjectName, u.nickname
        )
        FROM Tale t
        JOIN t.subject s
        JOIN t.user u
        WHERE t.taleId = :taleId
    """)
    Optional<TaleResponseDto> findTaleDetailById(@Param("taleId") Long taleId);

    @Query("""
        SELECT COUNT(t)
        FROM Tale t
        WHERE t.user.userId = :userId
        AND t.publish = true
    """)
    int countPublishedTalesByUserId(@Param("userId") Long userId);

    boolean existsByScenario_ScenarioId(Long scenarioId);

    @Query("""
        SELECT new com.pictale.tale.dto.response.TaleListResponseDto(
            t.taleId, t.taleTitle,
            COALESCE(t.customCover, t.taleCover),
            t.publish, t.taleSummary, t.taleDate,
            s.subjectName, u.nickname
        )
        FROM Tale t
        JOIN t.subject s
        JOIN t.user u
        WHERE u.email = :email
        ORDER BY t.taleDate DESC
    """)
    Page<TaleListResponseDto> findMyTales(@Param("email") String email, Pageable pageable);

    @Query("""
        SELECT new com.pictale.tale.dto.response.TaleListResponseDto(
            t.taleId, t.taleTitle, 
            COALESCE(t.customCover, t.taleCover),
            t.publish, t.taleSummary, t.taleDate, 
            s.subjectName, u.nickname
        )
        FROM Tale t
        JOIN t.subject s
        JOIN t.user u
        WHERE u.email = :email
          AND t.publish = true
          AND t.taleState = true
        ORDER BY t.taleDate DESC
    """)
    Page<TaleListResponseDto> findPublicTalesByEmail(@Param("email") String email, Pageable pageable);

}
