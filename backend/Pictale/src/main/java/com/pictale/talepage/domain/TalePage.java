package com.pictale.talepage.domain;

import com.pictale.tale.domain.Tale;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Table(name = "tale_pages")
@IdClass(TalePagePk.class)
public class TalePage {

    @Id
    @Column(name = "scene_seq")
    private Long sceneSeq;

    @Id
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tale_id")
    private Tale tale;

    @Column(name = "scene_artwork", nullable = false)
    private String sceneArtwork;

    @Column(name = "scene_text", nullable = false, columnDefinition = "TEXT")
    private String sceneText;
}
