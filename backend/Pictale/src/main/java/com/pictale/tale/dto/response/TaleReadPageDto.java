package com.pictale.tale.dto.response;

public record TaleReadPageDto(
        Long sceneSeq,
        String sceneArtwork,
        String sceneText
) {}