package com.pictale.user.service;

import com.pictale.user.dto.request.UserRegisterRequestDto;

public interface UserService {
    void registerUser(UserRegisterRequestDto userRegisterRequestDto);
}
