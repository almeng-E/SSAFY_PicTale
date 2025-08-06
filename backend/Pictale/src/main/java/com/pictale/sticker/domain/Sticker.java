package com.pictale.sticker.domain;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "stickers")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class Sticker {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "sticker_id")
    private Long id;

    @Column(name = "sticker_img", nullable = false)
    private String stickerImg;
}