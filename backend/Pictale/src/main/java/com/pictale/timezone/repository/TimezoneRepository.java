package com.pictale.timezone.repository;

import com.pictale.timezone.domain.Timezone;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TimezoneRepository extends JpaRepository<Timezone, Long> {
}
