package com.pictale.wordimage.controller;

import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.wordimage.dto.request.WordImageDeleteRequestDto;
import com.pictale.wordimage.service.WordImageService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/words/images")
@RequiredArgsConstructor
public class WordImageController {

    private final WordImageService wordImageService;

    @PostMapping
    public ResponseEntity<?> uploadWordImage(
            @RequestParam("image") MultipartFile image,
            @RequestParam("wordId")  Long wordId,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        String email = userDetails.getUsername();
        wordImageService.createWordImage(wordId, email, image);

        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @DeleteMapping
    public ResponseEntity<?> deleteWordImage(
            @RequestBody @Valid WordImageDeleteRequestDto wordImageDeleteRequestDto,
            @AuthenticationPrincipal UserDetails userDetails
    ){
        String email = userDetails.getUsername();
        wordImageService.deleteWordImage(wordImageDeleteRequestDto, email);

        return ResponseEntity.status(HttpStatus.OK).build();
    }

    @GetMapping("/{wordImgId}")
    public ResponseEntity<WordDetailResponseDto> getWordImage(
            @PathVariable Long wordImgId
    ){
        return ResponseEntity.ok(wordImageService.getWordImage(wordImgId));
    }

}
