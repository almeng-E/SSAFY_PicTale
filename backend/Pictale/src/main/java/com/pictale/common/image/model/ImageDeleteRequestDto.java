package com.pictale.common.image.model;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;


@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class ImageDeleteRequestDto {

    @NotBlank
    private String fileName;

    @NotNull
    private FileType fileType;
}