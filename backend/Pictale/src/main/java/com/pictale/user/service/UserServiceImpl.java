package com.pictale.user.service;

import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.user.domain.User;
import com.pictale.user.dto.request.UpdatePasswordRequestDto;
import com.pictale.user.dto.request.UserRegisterRequestDto;
import com.pictale.user.dto.request.UserUpdateRequestDto;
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
    public UserMyInfoResponseDto getMyIfno(String email) {
        //todo : 팔로워수, 나의 그림책 수 추가 dto에도 추가
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);
        return new UserMyInfoResponseDto(
                user.getEmail(),
                user.getUserName(),
                user.getNickname(),
                user.getProfileImage(),
                user.getBirthday(),
                user.isState());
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
    public GetUserByEmailResponseDto getUserByEmail() {
        return null;
    }


}
