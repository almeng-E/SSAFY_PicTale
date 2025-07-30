package com.pictale.user.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.cglib.core.Local;

import java.time.LocalDateTime;

@Entity
@Getter
@Table(name = "users")
@NoArgsConstructor
public class User {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long userId;

    @Column(nullable = false,unique = true)
    private String email;

    @Column(nullable = true)
    private String password;

    @Column(nullable = true,length = 50)
    private String oauthProvider;

    @Column(nullable = true)
    private String oauthId;

    @Column(nullable = false,length = 50)
    private String userName;

    @Column(nullable = false , unique = true,length = 50)
    private String nickname;

    @Column(nullable = true)
    private String profileImage;

    @Column(nullable = true)
    private LocalDateTime birthday;

    @Column(nullable = false,columnDefinition = "TINYINT(1) DEFAULT 1")
    private boolean state;

    @Column(nullable = false,columnDefinition = "TINYINT(1) DEFAULT 0")
    private boolean role;

    @Column(nullable = false)
    private LocalDateTime registDate;

    @Column(nullable = false,columnDefinition = "TINYINT(1) DEFAULT 0")
    private boolean publishs;
    public User(Long userId,String userName,String profileImage){
        this.userId = userId;
        this.userName = userName;
        this.profileImage = profileImage;
    }

}
