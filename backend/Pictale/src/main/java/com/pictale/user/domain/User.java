package com.pictale.user.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Collection;

@Entity
@Getter
@Table(name = "users")
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long userId;

    @Column(nullable = false,unique = true)
    private String email;

    @Column
    private String password;

    @Column(length = 50)
    private String oauthProvider;

    @Column
    private String oauthId;

    @Column(nullable = false,length = 50)
    private String userName;

    @Column(nullable = false , unique = true,length = 50)
    private String nickname;

    @Column
    private String profileImage;

    @Column(nullable = false)
    private LocalDate birthday;

    @Column(nullable = false,columnDefinition = "TINYINT(1) DEFAULT 1")
    private boolean state;

    @Column(nullable = false,columnDefinition = "TINYINT(1) DEFAULT 0")
    private boolean role;

    @Column(nullable = false , insertable = false)
    private LocalDateTime registDate;

    @Column(nullable = false,columnDefinition = "TINYINT(1) DEFAULT 0")
    private boolean publish;
    public User(Long userId,String userName,String profileImage){
        this.userId = userId;
        this.userName = userName;
        this.profileImage = profileImage;
    }

    public User(String email,String userName,String oauthProvider,String oauthId,String nickname,LocalDate birthday
                ){
        this.email = email;
        this.userName = userName;
        this.oauthProvider = oauthProvider;
        this.oauthId = oauthId;
        this.nickname = nickname;
        this.birthday = birthday;
    }
    public static User of(String email, String password, String userName, String nickname, LocalDate birthday) {
        return User.builder()
                .email(email)
                .password(password)
                .userName(userName)
                .nickname(nickname)
                .birthday(birthday)
                .state(true)
                .role(false)
                .publish(false)
                .build();
    }

    public void updateUserInfo(String userName, LocalDate birthday, String nickname) {
        this.userName = userName;
        this.birthday = birthday;
        this.nickname = nickname;
    }

    public void updateUserProfileImage(String profileImageUrl){
        this.profileImage = profileImageUrl;
    }
    public void deleteUser() {
        this.state = false;
    }

    public void updatePassword(String newPassword) {
        this.password = newPassword;
    }

    @OneToMany(mappedBy = "follower")
    private Collection<Follow> follow;

    public Collection<Follow> getFollow() {
        return follow;
    }

    public void setFollow(Collection<Follow> follow) {
        this.follow = follow;
    }
}
