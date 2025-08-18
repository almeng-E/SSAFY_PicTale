package com.pictale.user.repository;

import com.pictale.user.domain.EmailToken;
import org.springframework.data.repository.CrudRepository;

import java.util.Optional;

public interface EmailVerificationTokenRepository extends CrudRepository<EmailToken, String> {
    Optional<EmailToken> findByEmail(String email);
}