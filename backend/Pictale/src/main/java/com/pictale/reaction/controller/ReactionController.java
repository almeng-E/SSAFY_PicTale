package com.pictale.reaction.controller;

import com.pictale.reaction.dto.request.AddStickerRequestDto;
import com.pictale.reaction.dto.request.GetReactionTableRequestDto;
import com.pictale.reaction.dto.response.GetReactionTableResponseDto;
import com.pictale.reaction.service.ReactionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@RequestMapping("/reactions")
@Tag(name = "Reaction API", description = "반응 관련 API")
public class ReactionController {

    private final ReactionService reactionService;
    @GetMapping("/{taleId}")
    @Operation(
            summary = "반응 테이블 URL 조회",
            description = "특정 동화(taleId)의 반응 테이블 URL을 반환합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "조회 성공",
                            content = @Content(
                                    mediaType = "application/json",
                                    schema = @Schema(implementation = GetReactionTableResponseDto.class)
                            )
                    )
            }
    )
    @Parameter(name = "taleId", description = "동화 ID", example = "2", required = true)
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
    @Operation(
            summary = "반응(스티커) 추가",
            description = "인증된 사용자가 특정 동화에 스티커(반응)를 남깁니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "반응 등록 성공")
            }
    )
    public ResponseEntity<String> addStickerToReactionTalbe(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody AddStickerRequestDto addStickerRequestDto
            ){
        //todo:같은 사용자가 같은 tale에 반응여러개 안되게 막기
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("인증된 사용자가 아닙니다.");
        }

        reactionService.addStickerToReactionTalbe(userDetails.getUsername(),addStickerRequestDto);
        return ResponseEntity.ok("반응을 남겼습니다");
    }

}
