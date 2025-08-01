package com.pictale.user.controller;

import com.pictale.user.dto.request.UserRegisterRequestDto;
import com.pictale.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @PostMapping()
    public ResponseEntity<?> register(@RequestBody UserRegisterRequestDto userRegisterRequestDto){
        userService.registerUser(userRegisterRequestDto);
        return ResponseEntity.ok("회원가입 성공");
    }

}
