package com.pictale.reaction.controller;

import com.pictale.reaction.dto.request.AddStickerRequestDto;
import com.pictale.reaction.dto.request.GetReactionTableRequestDto;
import com.pictale.reaction.dto.response.GetReactionTableResponseDto;
import com.pictale.reaction.service.ReactionService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@RequestMapping("/reactions")
public class ReactionController {

    private final ReactionService reactionService;
    @GetMapping("/{taleId}")
    public ResponseEntity<GetReactionTableResponseDto> getReactionTable(
            @PathVariable Long taleId
    ){
        GetReactionTableRequestDto getReactionTableRequestDto = new GetReactionTableRequestDto(taleId);
        GetReactionTableResponseDto getReactionTableResponseDto = new GetReactionTableResponseDto(
                reactionService.getReactionTable(getReactionTableRequestDto)
        );
        return ResponseEntity.ok(getReactionTableResponseDto);
    }

    @PostMapping
    public ResponseEntity<String> addStickerToReactionTalbe(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody AddStickerRequestDto addStickerRequestDto
            ){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("인증된 사용자가 아닙니다.");
        }

        reactionService.addStickerToReactionTalbe(userDetails.getUsername(),addStickerRequestDto);
        return ResponseEntity.ok("반응을 남겼습니다");
    }

}
