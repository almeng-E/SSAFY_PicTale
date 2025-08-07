package com.pictale.user.service;

import com.pictale.user.dto.request.EmailVerificationRequestDto;

public interface EmailService {
    void sendVerificationEmail(String email);
    void verifyEmailToken(EmailVerificationRequestDto emailVerificationRequestDto);
}
