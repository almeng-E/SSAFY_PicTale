package com.pictale.wordimage.controller;

import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.wordimage.dto.request.WordImageDeleteRequestDto;
import com.pictale.wordimage.dto.request.WordImageRegistRequestDto;
import com.pictale.wordimage.service.WordImageService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/words/images")
@RequiredArgsConstructor
@Tag(name = "단어 이미지 API", description = "단어 이미지 업로드, 삭제, 조회 API")
public class WordImageController {

    private final WordImageService wordImageService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(
            summary = "단어 이미지 업로드",
            description = "단어 ID와 이미지를 업로드합니다.",
            requestBody = @io.swagger.v3.oas.annotations.parameters.RequestBody(
                    required = true,
                    content = @Content(
                            mediaType = MediaType.MULTIPART_FORM_DATA_VALUE,
                            schema = @Schema(implementation = WordImageRegistRequestDto.class)
                    )
            ),
            responses = {
                    @ApiResponse(responseCode = "201", description = "이미지 업로드 성공"),
                    @ApiResponse(responseCode = "401", description = "인증 실패")
            }
    )
    public ResponseEntity<Void> uploadWordImage(
            @ModelAttribute WordImageRegistRequestDto request,   // DTO로 받기
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        String email = userDetails.getUsername();
        wordImageService.createWordImage(request.getWordId(), email, request.getFile());
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }


    @DeleteMapping
    @Operation(
            summary = "단어 이미지 삭제",
            description = "단어 이미지 ID를 이용해 업로드한 이미지를 삭제합니다.",
            responses = @ApiResponse(
                    responseCode = "200",
                    description = "이미지 삭제 성공"
            )
    )
    public ResponseEntity<Void> deleteWordImage(
            @RequestBody @Valid WordImageDeleteRequestDto wordImageDeleteRequestDto,
            @AuthenticationPrincipal UserDetails userDetails
    ){
        String email = userDetails.getUsername();
        wordImageService.deleteWordImage(wordImageDeleteRequestDto, email);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{wordImgId}")
    @Operation(
            summary = "단어 이미지 조회",
            description = "단어 이미지 ID를 이용하여 단어 이미지 상세 정보를 조회합니다.",
            responses = @ApiResponse(
                    responseCode = "200",
                    description = "조회 성공",
                    content = @Content(schema = @Schema(implementation = WordDetailResponseDto.class))
            )
    )
    @Parameter(name = "wordImgId", description = "조회할 단어 이미지 ID", example = "1", required = true)
    public ResponseEntity<WordDetailResponseDto> getWordImage(
            @PathVariable Long wordImgId
    ){
        return ResponseEntity.ok(wordImageService.getWordImage(wordImgId));
    }
}
