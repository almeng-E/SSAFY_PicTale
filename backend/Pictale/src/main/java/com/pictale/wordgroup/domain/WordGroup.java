package com.pictale.wordgroup.domain;

import com.pictale.wordgroup.dto.WordGroupResponseDto;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Getter
@Table(name = "word_groups")
@AllArgsConstructor
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class WordGroup {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "word_group_id")
    private Long wordGroupId;

    @Column(name = "word_group", nullable = false)
    private String wordGroup;

    public WordGroup of(WordGroupResponseDto wordGroupResponseDto){
        return new WordGroup(null, wordGroupResponseDto.getWordGroup());
    }
}
