package com.pictale.reaction.domain;

import com.pictale.sticker.domain.Sticker;
import com.pictale.user.domain.User;
import com.pictale.tale.domain.Tale;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "reactions")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class Reaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "reaction_id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sticker_id", nullable = false)
    private Sticker sticker;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tale_id", nullable = false)
    private Tale tale;

    public static Reaction of(Sticker sticker, User user, Tale tale) {
        return Reaction.builder()
                .sticker(sticker)
                .user(user)
                .tale(tale)
                .build();
    }
}
