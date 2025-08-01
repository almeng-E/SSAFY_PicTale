package com.pictale.user.service;

import com.pictale.user.domain.User;
import com.pictale.user.dto.request.UserRegisterRequestDto;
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
public class UserServiceImpl implements UserService{
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    @Override
    @Transactional
    public void registerUser(UserRegisterRequestDto userRegisterRequestDto) {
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

}
