package com.pictale.user.controller;

import com.pictale.user.dto.request.FollowRequestDto;
import com.pictale.user.dto.response.GetFollowListResponseDto;
import com.pictale.user.service.FollowService;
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
public class FollowController {
    private final FollowService followService;

    @PostMapping
    public ResponseEntity<String> follow(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody @Valid FollowRequestDto followRequestDto
            ){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("인증된 사용자가 아닙니다.");
        }
        String email = userDetails.getUsername();
        followService.follow(email,followRequestDto.getFolloweeEmail());

        return ResponseEntity.ok("팔로우가 완료 되었습니다.");
    }

    @DeleteMapping
    public ResponseEntity<String> deleteFollow(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody @Valid FollowRequestDto followRequestDto
    ){
        if(userDetails == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("인증된 사용자가 아닙니다.");
        }
        followService.deleteFollow(userDetails.getUsername(),followRequestDto.getFolloweeEmail());
        return ResponseEntity.ok("팔로우 취소가 완료되었습니다.");
    }

    @GetMapping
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
