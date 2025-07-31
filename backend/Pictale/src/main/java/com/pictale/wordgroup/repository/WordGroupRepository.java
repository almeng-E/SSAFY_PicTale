package com.pictale.wordgroup.repository;

import com.pictale.wordgroup.domain.WordGroup;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WordGroupRepository extends JpaRepository<WordGroup, Long> {
}
