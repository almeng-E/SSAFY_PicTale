package com.pictale.user.controller;

import com.pictale.common.image.model.FileType;
import com.pictale.common.image.model.ImageUploadResponse;
import com.pictale.common.image.service.ImageService;
import com.pictale.user.dto.request.*;
import com.pictale.user.dto.response.GetUserByEmailResponseDto;
import com.pictale.user.dto.response.UserMyInfoResponseDto;
import com.pictale.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.validation.Valid;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;
    private final ImageService imageService;

    @PostMapping
    public ResponseEntity<String> register(@RequestBody @Valid UserRegisterRequestDto userRegisterRequestDto){
        userService.registerUser(userRegisterRequestDto);
        return ResponseEntity.status(HttpStatus.CREATED).body("회원가입 성공");
    }

    @GetMapping("/mypage")
    public ResponseEntity<UserMyInfoResponseDto> getMyInfo(@AuthenticationPrincipal UserDetails userDetails){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        UserMyInfoResponseDto userMyInfoResponseDto = userService.getMyInfo(userDetails.getUsername());
        return ResponseEntity.ok(userMyInfoResponseDto);
    }

    @PutMapping
    public ResponseEntity<String> updateMyInfo(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody @Valid UserUpdateRequestDto userUpdateRequestDto
    ){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("인증된 사용자가 아닙니다.");
        }

        String email = userDetails.getUsername();
        userService.updateUser(email,userUpdateRequestDto);
        return ResponseEntity.ok("회원수정 성공");
    }

    @DeleteMapping
    public ResponseEntity<String> deleteUser(
            @AuthenticationPrincipal UserDetails userDetails
    ){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("인증된 사용자가 아닙니다.");
        }

        String email =  userDetails.getUsername();
        userService.deleteUser(email);
        return ResponseEntity.ok("회원이 삭제되었습니다");
    }

    @PutMapping("/profile-image")
    public ResponseEntity<String> updateMyProfileImage(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam("file")MultipartFile file
            ){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("인증된 사용자가 아닙니다.");
        }

        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body("파일이 업로드되지 않았습니다.");
        }

        FileType type = FileType.PROFILE;
        String email = userDetails.getUsername();
        ImageUploadResponse imageUploadResponse = imageService.uploadImage(file,type);
        userService.updateUserProfileImage(imageUploadResponse.getFileUrl(),email);
        return ResponseEntity.ok("회원 이미지가 수정되었습니다.");
    }

    @PutMapping("/password-update")
    public ResponseEntity<String> updatePassword(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody @Valid UpdatePasswordRequestDto updatePasswordRequestDto

            ){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("인증된 사용자가 아닙니다.");
        }
        String email = userDetails.getUsername();
        userService.updatePassword(email,updatePasswordRequestDto);
        return ResponseEntity.ok("비밀번호 수정이 완료되었습니다.");
    }

    @GetMapping("/{email}")
    public ResponseEntity<GetUserByEmailResponseDto> getUserByEmail(@PathVariable String email){
        GetUserByEmailRequestDto getUserByEmailRequestDto = new GetUserByEmailRequestDto(email);
        GetUserByEmailResponseDto getUserByEmailResponseDto = userService.getUserByEmail(getUserByEmailRequestDto);
        return ResponseEntity.ok(getUserByEmailResponseDto);
    }

    @PostMapping("/check-nickname")
    public ResponseEntity<Boolean> checkExistNickname(
            @RequestBody @Valid CheckExistNicknameReqeustDto checkExistNicknameReqeustDto
            ){
        return ResponseEntity.ok(userService.checkExistNickname(checkExistNicknameReqeustDto));
    }
}
