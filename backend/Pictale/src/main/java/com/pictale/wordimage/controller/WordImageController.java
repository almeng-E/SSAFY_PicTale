package com.pictale.wordimage.controller;

import com.pictale.wordimage.dto.request.WordImageDeleteRequestDto;
import com.pictale.wordimage.service.WordImageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/words/images/")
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
            @RequestParam WordImageDeleteRequestDto wordImageDeleteRequestDto
    ){
        wordImageService.deleteWordImage(wordImageDeleteRequestDto);

        return ResponseEntity.status(HttpStatus.OK).build();
    }
}
