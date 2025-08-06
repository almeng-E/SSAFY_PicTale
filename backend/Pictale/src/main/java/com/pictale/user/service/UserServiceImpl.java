package com.pictale.user.service;

import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.user.domain.User;
import com.pictale.user.dto.request.*;
import com.pictale.user.dto.response.GetUserByEmailResponseDto;
import com.pictale.user.dto.response.UserMyInfoResponseDto;
import com.pictale.user.exception.EmailAlreadyExistsException;
import com.pictale.user.exception.NicknameAlreadyExistsException;
import com.pictale.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
@Transactional
public class UserServiceImpl implements UserService{
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final FollowService followService;
    @Override
    public void registerUser(UserRegisterRequestDto userRegisterRequestDto) {
        //todo : 재가입자 처리
        String email = userRegisterRequestDto.getEmail();
        String password = userRegisterRequestDto.getPassword();
        String userName = userRegisterRequestDto.getUserName();
        String nickname = userRegisterRequestDto.getNickname();
        LocalDate birthDay = userRegisterRequestDto.getBirthday();

        userRepository.findByEmail(email).ifPresent(user ->{
            throw new EmailAlreadyExistsException();
        });

        userRepository.findByNickname(nickname).ifPresent(user ->{
            throw new NicknameAlreadyExistsException();
        });
        String encodedPassword = passwordEncoder.encode(password);

        User user = User.of(email, encodedPassword, userName, nickname, birthDay);
        userRepository.save(user);
    }

    @Override
    public void updateUser(String email,UserUpdateRequestDto userUpdateRequestDto) {
        String userName= userUpdateRequestDto.getUserName();
        LocalDate birthday=userUpdateRequestDto.getBirthday();
        String nickname=userUpdateRequestDto.getNickname();
        
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);

        user.updateUserInfo(userName, birthday, nickname);

    }

    public void deleteUser(String email){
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
        return UserMyInfoResponseDto.of(user,followerCount);
    }

    @Override
    public void updateUserProfileImage(String profileImageUrl,String email){
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);
        user.updateUserProfileImage(profileImageUrl);
    }

    @Override
    public void updatePassword(String email,UpdatePasswordRequestDto updatePasswordRequestDto) {
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);

        String newEncodedPassword = passwordEncoder.encode(updatePasswordRequestDto.getNewPassword());

        user.updatePassword(newEncodedPassword);
    }

    @Override
    public GetUserByEmailResponseDto getUserByEmail(GetUserByEmailRequestDto getUserByEmailRequestDto) {
        User user = userRepository.findByEmail(getUserByEmailRequestDto.getEmail()).orElseThrow(UserNotFoundException::new);
        int followersCount = followService.countUserFollowers(user.getEmail());
        GetUserByEmailResponseDto getUserByEmailResponseDto;

        if (!user.isState()) {
            // 삭제된 사용자 처리
            return GetUserByEmailResponseDto.deletedUser();
        }

        if(user.isPublish()){
            getUserByEmailResponseDto = GetUserByEmailResponseDto.of(user,followersCount);
        }
        else{
            getUserByEmailResponseDto = new GetUserByEmailResponseDto(
                    "비공개",
                    user.getNickname(),
                    user.getProfileImage(),
                    user.getBirthday(),
                    true,
                    followersCount
            );
        }

        return getUserByEmailResponseDto;
    }

    @Override
    public boolean checkRegistedUser(String email) {
        if(userRepository.findByEmail(email).isEmpty()){
            return false;
        }
        else{
            return true;
        }
    }

    @Override
    public boolean checkExistNickname(CheckExistNicknameReqeustDto checkExistNicknameReqeustDto) {
        if(userRepository.existsByNickname(checkExistNicknameReqeustDto.getNickname())){
            return false;
        }
        else{
            return true;
        }
    }


}
