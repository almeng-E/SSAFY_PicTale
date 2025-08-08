package com.pictale.wordimage.domain;

import com.pictale.user.domain.User;
import com.pictale.word.domain.Word;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Getter
@Table(name = "word_images")
@NoArgsConstructor
@AllArgsConstructor
public class WordImage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "word_img_id", nullable = false)
    private Long wordImageId;

    @Column(name = "img", nullable = false)
    private String img;

    @Column(name = "word_img_caption", nullable = false)
    private String wordImageCaption;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "word_id")
    private Word word;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    public static WordImage of(String img, String wordImageCaption, Word word, User user) {
        return new WordImage(
                null,
                img,
                wordImageCaption,
                word,
                user
        );
    }

}
