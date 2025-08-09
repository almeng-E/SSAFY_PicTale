package com.pictale.element.controller;

import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.element.dto.request.ElementDeleteRequestDto;
import com.pictale.element.dto.request.ElementCreateRequestDto;
import com.pictale.element.dto.request.ElementUpdateRequestDto;
import com.pictale.element.dto.response.ElementCreateResponseDto;
import com.pictale.element.dto.response.ElementListResponseDto;
import com.pictale.element.service.ElementService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/elements")
public class ElementController {

    private final ElementService elementService;

    // #1. 문장요소 생성하기
    @PostMapping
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
    public ResponseEntity<ElementListResponseDto> getElementsBySentenceId(@PathVariable Long sentenceId) {
        return ResponseEntity.ok(elementService.getElementsBySentenceId(sentenceId));
    }

    // #3. 문장요소 순서 수정하기
    @PutMapping
    public ResponseEntity<Void> updateElementSeq(@RequestBody @Valid ElementUpdateRequestDto requestDto) {
        elementService.updateElementSeq(requestDto);
        return ResponseEntity.ok().build();
    }

    // #4. 문장요소 삭제하기
    @DeleteMapping
    public ResponseEntity<Void> deleteElement(@RequestBody @Valid ElementDeleteRequestDto requestDto) {
        elementService.deleteElement(requestDto);
        return ResponseEntity.ok().build();
    }

}
