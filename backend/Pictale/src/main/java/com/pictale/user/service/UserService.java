package com.pictale.user.service;

import com.pictale.auth.dto.response.LoginResponseDto;
import com.pictale.user.dto.request.*;
import com.pictale.user.dto.response.GetUserByEmailResponseDto;
import com.pictale.user.dto.response.UserMyInfoResponseDto;

public interface UserService {
    LoginResponseDto registerUser(UserRegisterRequestDto userRegisterRequestDto);
    void updateUser(String email,UserUpdateRequestDto userUpdateRequestDto);
    void deleteUser(String email);
    UserMyInfoResponseDto getMyInfo(String email);
    void updateUserProfileImage(String profileImageUrl,String email);
    void updatePassword(String email,UpdatePasswordRequestDto updatePasswordRequestDto);
    GetUserByEmailResponseDto getUserByEmail(GetUserByEmailRequestDto getUserByEmailRequestDto);
    GetUserByEmailResponseDto getUserByNickname(String nickname);
    boolean checkRegistedUser(String email);
    boolean checkExistNickname(CheckExistNicknameReqeustDto checkExistNicknameReqeustDto);
}
