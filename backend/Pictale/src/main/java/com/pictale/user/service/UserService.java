package com.pictale.user.service;

import com.pictale.user.dto.request.GetUserByEmailRequestDto;
import com.pictale.user.dto.request.UpdatePasswordRequestDto;
import com.pictale.user.dto.request.UserRegisterRequestDto;
import com.pictale.user.dto.request.UserUpdateRequestDto;
import com.pictale.user.dto.response.GetUserByEmailResponseDto;
import com.pictale.user.dto.response.UserMyInfoResponseDto;

public interface UserService {
    void registerUser(UserRegisterRequestDto userRegisterRequestDto);
    void updateUser(String email,UserUpdateRequestDto userUpdateRequestDto);
    void deleteUser(String email);
    UserMyInfoResponseDto getMyInfo(String email);
    void updateUserProfileImage(String profileImageUrl,String email);
    void updatePassword(String email,UpdatePasswordRequestDto updatePasswordRequestDto);
    GetUserByEmailResponseDto getUserByEmail(GetUserByEmailRequestDto getUserByEmailRequestDto);
}
