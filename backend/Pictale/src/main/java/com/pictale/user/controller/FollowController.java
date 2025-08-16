package com.pictale.user.controller;

import com.pictale.user.dto.request.FollowRequestDto;
import com.pictale.user.dto.response.GetFollowListResponseDto;
import com.pictale.user.service.FollowService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/follows")
@RequiredArgsConstructor
@Tag(name = "Follow API", description = "팔로우 관련 API")
public class FollowController {
    private final FollowService followService;

    @PostMapping
    @Operation(
            summary = "팔로우",
            description = "인증된 사용자가 다른 사용자를 팔로우합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "팔로우 성공")
            }
    )
    public ResponseEntity<String> follow(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody @Valid FollowRequestDto followRequestDto
            ){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("인증된 사용자가 아닙니다.");
        }
        String email = userDetails.getUsername();
        followService.follow(email,followRequestDto.getFollowNickname());

        return ResponseEntity.ok("팔로우가 완료 되었습니다.");
    }

    @DeleteMapping
    @Operation(
            summary = "팔로우 취소",
            description = "인증된 사용자가 팔로우를 취소합니다.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "팔로우 취소 성공"),
                    @ApiResponse(responseCode = "401", description = "인증 실패")
            }
    )
    public ResponseEntity<String> deleteFollow(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody @Valid FollowRequestDto followRequestDto
    ){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("인증된 사용자가 아닙니다.");
        }
        followService.deleteFollow(userDetails.getUsername(),followRequestDto.getFollowNickname());
        return ResponseEntity.ok("팔로우 취소가 완료되었습니다.");
    }

    @GetMapping
    @Operation(
            summary = "팔로우 목록 조회",
            description = "인증된 사용자가 팔로우한 사용자 목록을 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "팔로우 목록 조회 성공",
                            content = @Content(
                                    mediaType = "application/json",
                                    array = @ArraySchema(schema = @Schema(implementation = GetFollowListResponseDto.class))
                            )
                    ),
                    @ApiResponse(responseCode = "401", description = "인증 실패")
            }
    )
    public  ResponseEntity<List<GetFollowListResponseDto>> getFollowList(
            @AuthenticationPrincipal UserDetails userDetails
    ){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        String email = userDetails.getUsername();
        List< GetFollowListResponseDto> getFollowListResponseDtos = followService.getFollowList(email);

        return ResponseEntity.ok(getFollowListResponseDtos);
    }
}
