package com.pictale.user.service;

import com.pictale.user.domain.User;
import com.pictale.user.exception.EmailAlreadyExistsException;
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
    public User registerUser(String email, String password, String userName, String nickname, LocalDate birthDay) {
        userRepository.findByEmail(email).ifPresent(user ->{
            throw new EmailAlreadyExistsException();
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
