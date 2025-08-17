package com.pictale.user.service;

import com.pictale.auth.domain.RefreshToken;
import com.pictale.auth.dto.response.LoginResponseDto;
import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.auth.jwt.JwtTokenProvider;
import com.pictale.auth.repository.RefreshTokenRepository;
import com.pictale.tale.repository.TaleRepository;
import com.pictale.user.domain.User;
import com.pictale.user.dto.request.*;
import com.pictale.user.dto.response.GetUserByEmailResponseDto;
import com.pictale.user.dto.response.UserMyInfoResponseDto;
import com.pictale.user.exception.EmailAlreadyExistsException;
import com.pictale.user.exception.NicknameAlreadyExistsException;
import com.pictale.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
@Transactional
@Slf4j
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final FollowService followService;
    private final TaleRepository taleRepository;
    private final JwtTokenProvider jwtTokenProvider;
    private final RefreshTokenRepository refreshTokenRepository;
    @Override
    public LoginResponseDto registerUser(UserRegisterRequestDto userRegisterRequestDto) {
        log.info("회원가입 요청: {}", userRegisterRequestDto);
        String accessToken="";
        String refreshToken="";
        try{
        String email = userRegisterRequestDto.getEmail();
        String password = userRegisterRequestDto.getPassword();
        String userName = userRegisterRequestDto.getUserName();
        String nickname = userRegisterRequestDto.getNickname();
        LocalDate birthDay = userRegisterRequestDto.getBirthday();

        userRepository.findByEmail(email).ifPresent(user -> {
            if (user.isState()) {
                throw new EmailAlreadyExistsException();
            }
        });

        userRepository.findByNickname(nickname).ifPresent(user -> {
            throw new NicknameAlreadyExistsException();
        });
        String encodedPassword = passwordEncoder.encode(password);

        User user = User.of(email, encodedPassword, userName, nickname, birthDay);
        userRepository.save(user);

        accessToken = jwtTokenProvider.createAccessToken(user.getEmail(),user.isRole());
        refreshToken = jwtTokenProvider.createRefreshToken();
        refreshTokenRepository.save(new RefreshToken(user.getEmail(),refreshToken));}
        catch (Exception e){
            log.error("회원가입 실패", e); // 에러 로그 추가
        }
        return new LoginResponseDto(accessToken,refreshToken);
    }

    @Override
    public void updateUser(String email, UserUpdateRequestDto userUpdateRequestDto) {
        String userName = userUpdateRequestDto.getUserName();
        LocalDate birthday = userUpdateRequestDto.getBirthday();
        String nickname = userUpdateRequestDto.getNickname();

        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);

        user.updateUserInfo(userName, birthday, nickname);

    }

    public void deleteUser(String email) {
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);

        if (!user.isState()) {
            throw new IllegalStateException("이미 삭제된 사용자입니다.");
        }

        user.deleteUser();
    }

    @Override
    public UserMyInfoResponseDto getMyInfo(String email) {
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);
        int followerCount = followService.countUserFollowers(user.getEmail());
        int taleCount = taleRepository.countPublishedTalesByUserId(user.getUserId());
        return UserMyInfoResponseDto.of(user, followerCount,taleCount);
    }

    @Override
    public void updateUserProfileImage(String profileImageUrl, String email) {
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);
        user.updateUserProfileImage(profileImageUrl);
    }

    @Override
    public void updatePassword(String email, UpdatePasswordRequestDto updatePasswordRequestDto) {
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);

        String newEncodedPassword = passwordEncoder.encode(updatePasswordRequestDto.getNewPassword());

        user.updatePassword(newEncodedPassword);
    }

    @Override
    public GetUserByEmailResponseDto getUserByEmail(GetUserByEmailRequestDto getUserByEmailRequestDto) {
        User user = userRepository.findByEmail(getUserByEmailRequestDto.getEmail()).orElseThrow(UserNotFoundException::new);
        int followersCount = followService.countUserFollowers(user.getEmail());
        int taleCount = taleRepository.countPublishedTalesByUserId(user.getUserId());
        GetUserByEmailResponseDto getUserByEmailResponseDto;

        if (!user.isState()) {
            return GetUserByEmailResponseDto.deletedUser();
        }

        if (user.isPublish()) {
            getUserByEmailResponseDto = GetUserByEmailResponseDto.of(user, followersCount,taleCount);
        } else {
            getUserByEmailResponseDto = new GetUserByEmailResponseDto(
                    "비공개",
                    user.getNickname(),
                    user.getProfileImage(),
                    user.getBirthday(),
                    true,
                    followersCount,
                    taleCount
            );
        }

        return getUserByEmailResponseDto;
    }

    @Override
    public GetUserByEmailResponseDto getUserByNickname(String nickname) {
        User user = userRepository.findByNickname(nickname).orElseThrow(UserNotFoundException::new);
        int followersCount = followService.countUserFollowers(user.getEmail());
        int taleCount = taleRepository.countPublishedTalesByUserId(user.getUserId());
        GetUserByEmailResponseDto getUserByEmailResponseDto;

        if (!user.isState()) {
            return GetUserByEmailResponseDto.deletedUser();
        }

        if (user.isPublish()) {
            getUserByEmailResponseDto = GetUserByEmailResponseDto.of(user, followersCount,taleCount);
        } else {
            getUserByEmailResponseDto = new GetUserByEmailResponseDto(
                    "비공개",
                    user.getNickname(),
                    user.getProfileImage(),
                    user.getBirthday(),
                    true,
                    followersCount,
                    taleCount
            );
        }

        return getUserByEmailResponseDto;
    }

    @Override
    public boolean checkRegistedUser(String email) {
        return userRepository.findByEmail(email).isPresent();
    }

    @Override
    public boolean checkExistNickname(CheckExistNicknameReqeustDto checkExistNicknameReqeustDto) {
        return !userRepository.existsByNickname(checkExistNicknameReqeustDto.getNickname());
    }


}
