package com.pictale.user.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "follows", uniqueConstraints = {
        @UniqueConstraint(columnNames = {"follower", "followee"})
})
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
public class Follow {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 팔로우 하는 사람
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "follower", nullable = false)
    private User follower;

    // 팔로우 당하는 사람
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "followee", nullable = false)
    private User followee;

    @Column(name = "followed_at", nullable = false)
    private LocalDateTime followedAt;

    // 생성자
    public Follow(User follower, User followee) {
        this.follower = follower;
        this.followee = followee;
        this.followedAt = LocalDateTime.now();
    }

    public static Follow of(User follower, User followee) {
        return new Follow(follower, followee);
    }
}
