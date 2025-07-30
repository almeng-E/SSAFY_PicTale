package com.pictale.user.service;

import com.pictale.user.domain.User;
import com.pictale.user.dto.request.RegisterRequestDto;

import java.time.LocalDate;

public interface UserService {
    public User registerUser(RegisterRequestDto registerRequestDto);
}
