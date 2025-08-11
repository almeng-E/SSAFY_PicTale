package com.pictale.element.controller;

import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.element.dto.request.ElementCreateRequestDto;
import com.pictale.element.dto.request.ElementDeleteRequestDto;
import com.pictale.element.dto.request.ElementUpdateRequestDto;
import com.pictale.element.dto.response.ElementCreateResponseDto;
import com.pictale.element.dto.response.ElementListResponseDto;
import com.pictale.element.service.ElementService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/elements")
@Tag(name = "Element API", description = "문장 요소(Element) 관련 API")
public class ElementController {

    private final ElementService elementService;

    // #1. 문장요소 생성하기
    @PostMapping
    @Operation(
            summary = "문장 요소 생성",
            description = "인증된 사용자가 새로운 문장 요소를 생성합니다.",
            responses = {
                    @ApiResponse(responseCode = "201", description = "문장 요소 생성 성공")
            }
    )
    public ResponseEntity<ElementCreateResponseDto> createElement(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody @Valid ElementCreateRequestDto requestDto
    ) {
        if (userDetails == null) {
            throw new UserNotFoundException();
        }

        String email = userDetails.getUsername();
        ElementCreateResponseDto response = elementService.createElement(email, requestDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);

    }

    // #2. 문장요소 조회하기 (가져오기)
    @GetMapping("/{sentenceId}")
    @Operation(
            summary = "문장 요소 목록 조회",
            description = "특정 문장 ID에 해당하는 모든 문장 요소를 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "문장 요소 목록 조회 성공",
                            content = @Content(schema = @Schema(implementation = ElementListResponseDto.class))
                    )
            }
    )
    @Parameter(name = "sentenceId", description = "조회할 문장의 ID", example = "1", required = true)
    public ResponseEntity<ElementListResponseDto> getElementsBySentenceId(@PathVariable Long sentenceId) {
        return ResponseEntity.ok(elementService.getElementsBySentenceId(sentenceId));
    }

    // #3. 문장요소 순서 수정하기
    @PutMapping
    @Operation(
            summary = "문장 요소 순서 수정",
            description = "문장 요소의 순서를 변경합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "순서 변경 성공")
            }
    )
    public ResponseEntity<Void> updateElementSeq(@RequestBody @Valid ElementUpdateRequestDto requestDto) {
        elementService.updateElementSeq(requestDto);
        return ResponseEntity.ok().build();
    }

    // #4. 문장요소 삭제하기
    @DeleteMapping
    @Operation(
            summary = "문장 요소 삭제",
            description = "문장 요소를 삭제합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "삭제 성공")
            }
    )
    public ResponseEntity<Void> deleteElement(@RequestBody @Valid ElementDeleteRequestDto requestDto) {
        elementService.deleteElement(requestDto);
        return ResponseEntity.ok().build();
    }

}
