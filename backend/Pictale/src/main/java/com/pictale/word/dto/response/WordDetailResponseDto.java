package com.pictale.word.dto.response;

import com.pictale.word.domain.Word;
import com.pictale.wordgroup.dto.response.WordGroupResponseDto;
import com.pictale.wordimage.domain.WordImage;
import com.pictale.wordimage.dto.response.WordImageResponseDto;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.lang.Nullable;

@Getter
@RequiredArgsConstructor(access = AccessLevel.PRIVATE)
@Schema(description = "단어 상세 응답 DTO")
public class WordDetailResponseDto {

    @Schema(description = "단어 ID", example = "204", requiredMode = Schema.RequiredMode.REQUIRED)
    private final Long wordId;

    @Schema(description = "단어명", example = "임금님", requiredMode = Schema.RequiredMode.REQUIRED)
    private final String word;

    @Schema(description = "단어 그룹 정보", requiredMode = Schema.RequiredMode.REQUIRED)
    private final WordGroupResponseDto wordGroup;

    @Nullable
    @Schema(description = "단어 이미지 정보 (없을 수 있음)", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
    private final WordImageResponseDto wordImage;

    public static WordDetailResponseDto of(final Word word, @Nullable final WordImage wordImage){
        return new WordDetailResponseDto(
                word.getWordId(),
                word.getWord(),
                WordGroupResponseDto.of(word.getWordGroup()),
                wordImage != null ? WordImageResponseDto.of(wordImage) : null
        );
    }
}
