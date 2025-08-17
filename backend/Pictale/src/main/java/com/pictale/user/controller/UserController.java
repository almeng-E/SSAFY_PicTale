package com.pictale.user.controller;

import com.pictale.auth.dto.response.LoginResponseDto;
import com.pictale.common.image.model.FileType;
import com.pictale.common.image.model.ImageUploadResponse;
import com.pictale.common.image.service.ImageService;
import com.pictale.user.dto.request.*;
import com.pictale.user.dto.response.GetUserByEmailResponseDto;
import com.pictale.user.dto.response.UserMyInfoResponseDto;
import com.pictale.user.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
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
@Slf4j
@Tag(name = "User API", description = "사용자 관련 API")
public class UserController {
    private final UserService userService;
    private final ImageService imageService;

    @PostMapping
    @Operation(
            summary = "사용자 회원가입",
            description = "새로운 사용자를 생성합니다.",
            responses = {
                    @ApiResponse(responseCode = "201", description = "사용자 생성 성공")
            }
    )
    public ResponseEntity<LoginResponseDto> register(@RequestBody @Valid UserRegisterRequestDto userRegisterRequestDto){
        log.info("회원가입 요청 시작: {}", userRegisterRequestDto.getEmail());
        LoginResponseDto loginResponseDto= userService.registerUser(userRegisterRequestDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(loginResponseDto);
    }

    @GetMapping("/mypage")
    @Operation(
            summary = "내 정보 조회",
            description = "인증된 사용자의 프로필 정보를 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "조회 성공",
                            content = @Content(schema = @Schema(implementation = UserMyInfoResponseDto.class))
                    ),
                    @ApiResponse(responseCode = "401", description = "인증 실패")
            }
    )
    public ResponseEntity<UserMyInfoResponseDto> getMyInfo(@AuthenticationPrincipal UserDetails userDetails){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        UserMyInfoResponseDto userMyInfoResponseDto = userService.getMyInfo(userDetails.getUsername());
        return ResponseEntity.ok(userMyInfoResponseDto);
    }

    @PutMapping
    @Operation(
            summary = "내 정보 수정",
            description = "인증된 사용자의 프로필 정보를 수정합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "수정 성공"),
                    @ApiResponse(responseCode = "401", description = "인증 실패")
            }
    )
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
    @Operation(
            summary = "회원 탈퇴",
            description = "인증된 사용자를 삭제합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "삭제 성공"),
                    @ApiResponse(responseCode = "401", description = "인증 실패")
            }
    )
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
    @Operation(
            summary = "프로필 이미지 수정",
            description = "인증된 사용자의 프로필 이미지를 수정합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "수정 성공"),
                    @ApiResponse(responseCode = "400", description = "요청 값 오류(파일 누락 등)"),
                    @ApiResponse(responseCode = "401", description = "인증 실패")
            }
    )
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
    @Operation(
            summary = "비밀번호 수정",
            description = "인증된 사용자의 비밀번호를 수정합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "수정 성공"),
                    @ApiResponse(responseCode = "400", description = "요청 값 오류"),
                    @ApiResponse(responseCode = "401", description = "인증 실패")
            }
    )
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
    @Operation(
            summary = "이메일로 사용자 조회",
            description = "이메일로 사용자를 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "조회 성공",
                            content = @Content(schema = @Schema(implementation = GetUserByEmailResponseDto.class))
                    ),
                    @ApiResponse(responseCode = "400", description = "사용자를 찾을 수 없음")
            }
    )
    public ResponseEntity<GetUserByEmailResponseDto> getUserByEmail(@PathVariable String email){
        GetUserByEmailRequestDto getUserByEmailRequestDto = new GetUserByEmailRequestDto(email);
        GetUserByEmailResponseDto getUserByEmailResponseDto = userService.getUserByEmail(getUserByEmailRequestDto);
        return ResponseEntity.ok(getUserByEmailResponseDto);
    }

    @GetMapping("/nickname/{nickname}")
    @Operation(
            summary = "닉네임으로 사용자 조회",
            description = "닉네임으로 사용자를 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "조회 성공",
                            content = @Content(schema = @Schema(implementation = GetUserByEmailResponseDto.class))
                    ),
                    @ApiResponse(responseCode = "400", description = "사용자를 찾을 수 없음")
            }
    )
    public ResponseEntity<GetUserByEmailResponseDto> getUserByNickname(@PathVariable String nickname){
        GetUserByEmailResponseDto getUserByEmailResponseDto = userService.getUserByNickname(nickname);
        return ResponseEntity.ok(getUserByEmailResponseDto);
    }

    @PostMapping("/check-nickname")
    @Operation(
            summary = "닉네임 중복 체크",
            description = "닉네임의 사용 가능 여부를 확인합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "확인 성공"),
                    @ApiResponse(responseCode = "400", description = "요청 값 오류")
            }
    )
    public ResponseEntity<Boolean> checkExistNickname(
            @RequestBody @Valid CheckExistNicknameReqeustDto checkExistNicknameReqeustDto
            ){
        return ResponseEntity.ok(userService.checkExistNickname(checkExistNicknameReqeustDto));
    }
}
