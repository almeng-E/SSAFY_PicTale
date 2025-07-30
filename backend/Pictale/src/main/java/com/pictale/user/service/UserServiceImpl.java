package com.pictale.user.service;

import com.pictale.user.domain.User;
import com.pictale.user.dto.request.RegisterRequestDto;
import com.pictale.user.exception.EmailAlreadyExistsException;
import com.pictale.user.exception.NicknameAlreadyExistsException;
import com.pictale.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService{
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    @Override
    public User registerUser(RegisterRequestDto registerRequestDto) {
        String email = registerRequestDto.getEmail();
        String password = registerRequestDto.getPassword();
        String userName = registerRequestDto.getUserName();
        String nickname = registerRequestDto.getNickname();
        LocalDate birthDay = registerRequestDto.getBirthday();

        userRepository.findByEmail(email).ifPresent(user ->{
            throw new EmailAlreadyExistsException();
        });

        userRepository.findByNickname(nickname).ifPresent(user ->{
            throw new NicknameAlreadyExistsException();
        });
        String encodedPassword = passwordEncoder.encode(password);

        User user = User.builder()
                .email(email)
                .password(encodedPassword)
                .userName(userName)
                .nickname(nickname)
                .birthday(birthDay)
                .build();

        return userRepository.save(user);
    }

}
