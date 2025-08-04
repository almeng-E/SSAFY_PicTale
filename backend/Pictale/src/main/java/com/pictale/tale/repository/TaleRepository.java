package com.pictale.tale.repository;

import com.pictale.tale.dto.TaleListResponseDto;
import com.pictale.tale.domain.Tale;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface TaleRepository extends JpaRepository<Tale, Long> {

    @Query("SELECT new com.pictale.tale.dto.TaleListResponseDto(" +
            "t.taleTitle, t.taleCover, t.publish, t.taleSummary, t.taleDate, " +
            "s.subjectName, u.nickname) " +
            "FROM Tale t " +
            "JOIN t.subject s " +
            "JOIN t.user u " +
            "WHERE t.publish = true " +
            "ORDER BY t.taleDate DESC")
    List<TaleListResponseDto> findAllPublishedTales();

}