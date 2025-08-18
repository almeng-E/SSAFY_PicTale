package com.pictale.user.service;

import com.pictale.user.dto.request.EmailVerificationRequestDto;

public interface EmailService {
    void sendVerificationEmail(String email);
    void verifyEmailToken(EmailVerificationRequestDto emailVerificationRequestDto);
    void verifyResetPassword(String email, String password);
    void sendVerificationResetPassword(String email);
}
