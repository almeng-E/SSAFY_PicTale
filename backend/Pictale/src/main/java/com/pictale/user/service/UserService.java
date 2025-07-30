package com.pictale.user.service;

import com.pictale.user.domain.User;

import java.time.LocalDate;

public interface UserService {
    public User registerUser(String email, String password, String userName,String nickName, LocalDate birthDay);
}
