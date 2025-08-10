package com.pictale.tale.controller;

import com.pictale.tale.dto.request.TaleCreateRequestDto;
import com.pictale.tale.dto.request.TaleDeleteRequestDto;
import com.pictale.tale.dto.request.TaleUpdateRequestDto;
import com.pictale.tale.dto.response.TaleListResponseDto;
import com.pictale.tale.dto.response.TaleResponseDto;
import com.pictale.tale.service.TaleService;
import com.pictale.user.repository.UserRepository;
import com.pictale.auth.exception.UserNotFoundException;

import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/tales")
public class TaleController {

    private final TaleService taleService;
    private final UserRepository userRepository;

    @PostMapping
    public ResponseEntity<Map<String, String>> createTale(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody TaleCreateRequestDto requestDto
    ) {
        if (userDetails == null) {
            throw new UserNotFoundException();
        }

        String email = userDetails.getUsername();
        taleService.createTale(email, requestDto);

        Map<String, String> response = new HashMap<>();
        response.put("message", "그림책 생성 요청이 완료되었습니다.");

        return ResponseEntity.status(HttpStatus.ACCEPTED).body(response);
    }

    @GetMapping
    public ResponseEntity<Page<TaleListResponseDto>> getFilteredTales(
            @RequestParam(defaultValue = "popular") String sort,
            @RequestParam(defaultValue = "0") Long subject_id,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "4") int size,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        Pageable pageable = PageRequest.of(Math.max(0, page - 1), size);
        Long userId = null;

        if (userDetails != null) {
            String email = userDetails.getUsername();
            userId = userRepository.findByEmail(email)
                    .orElseThrow(UserNotFoundException::new)
                    .getUserId();
        }

        Page<TaleListResponseDto> result = taleService.getFilteredTales(sort, subject_id, userId, pageable);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/{taleId}")
    public ResponseEntity<TaleResponseDto> getTaleById(@PathVariable Long taleId) {
        TaleResponseDto result = taleService.getTaleById(taleId);
        return ResponseEntity.ok(result);
    }

    @PutMapping
    public ResponseEntity<Void> updateTale(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody TaleUpdateRequestDto requestDto
    ) {
        if (userDetails == null) {
            throw new UserNotFoundException();
        }

        String email = userDetails.getUsername();
        taleService.updateTale(requestDto, email);

        return ResponseEntity.ok().build();
    }

    @DeleteMapping
    public ResponseEntity<Void> deleteTale(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody TaleDeleteRequestDto requestDto
    ) {
        if (userDetails == null) {
            throw new UserNotFoundException();
        }

        String email = userDetails.getUsername();
        String role = userDetails.getAuthorities().toString();
        role = role.replaceAll("[\\[\\]]", "");

        taleService.deleteTale(requestDto.getTaleId(), email, role);
        return ResponseEntity.ok().build();
    }

}
