package com.pictale.tale.repository;

import com.pictale.tale.dto.TaleListResponseDto;
import com.pictale.tale.domain.Tale;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface TaleRepository extends JpaRepository<Tale, Long> {

    @Query("SELECT new com.pictale.tale.dto.TaleListResponseDto(" +
            "t.taleTitle, t.taleCover, t.publish, t.taleSummary, t.taleDate, " +
            "t.subjectId.subjectName, t.userId.nickname) " +
            "FROM Tale t " +
            "JOIN t.subjectId " +
            "JOIN t.userId " +
            "WHERE t.publish = true " +
            "ORDER BY t.taleDate DESC")
    List<TaleListResponseDto> findAllPublishedTales();

}