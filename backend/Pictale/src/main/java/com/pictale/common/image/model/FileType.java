package com.pictale.common.image.model;

import lombok.Getter;

@Getter
public enum FileType {
    PROFILE("profile/"),
    COVER("tale/cover/"),
    ARTWORK("tale/artwork/"),
    WORD("word/"),
    BACKGROUND("background/");

    private final String subDirectory;

    FileType(String subDirectory) {
        this.subDirectory = subDirectory;
    }
}