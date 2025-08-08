package com.pictale.user.repository;

import com.pictale.user.domain.EmailToken;
import org.springframework.data.repository.CrudRepository;

public interface EmailVerificationTokenRepository extends CrudRepository<EmailToken, String> {
}