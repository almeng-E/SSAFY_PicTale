package com.pictale.tale.controller;

import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.tale.dto.request.TaleCreateRequestDto;
import com.pictale.tale.dto.request.TaleDeleteRequestDto;
import com.pictale.tale.dto.request.TaleUpdateRequestDto;
import com.pictale.tale.dto.response.TaleListResponseDto;
import com.pictale.tale.dto.response.TaleReadResponseDto;
import com.pictale.tale.dto.response.TaleResponseDto;
import com.pictale.tale.service.TaleService;
import com.pictale.user.repository.UserRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.Parameters;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/tales")
@Tag(name = "Tale API", description = "그림책(Tale) 관련 API")
public class TaleController {

    private final TaleService taleService;
    private final UserRepository userRepository;

    @PostMapping("/import-and-create")
    public ResponseEntity<Map<String, Object>> importScenario(
            @RequestBody Map<String, Object> payload,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        if (userDetails == null) throw new UserNotFoundException();
        String email = userDetails.getUsername();

        // JSON 파싱 + DB 저장 (Scenario/Scene/Sentence/Element)
        Long scenarioId = taleService.importTaleContents(email, payload);

        // 커밋 이후 새 트랜잭션에서 그림책 생성 (REQUIRES_NEW)
        Long taleId = taleService.createTale(email, new TaleCreateRequestDto(scenarioId));

        Map<String, Object> body = new HashMap<>();
        body.put("tale_id", taleId);

        return ResponseEntity.status(201)
                .header("Location", "/tales/" + taleId)
                .body(body);
    }

    @PostMapping
    @Operation(summary = "그림책 생성", description = "인증된 사용자가 새 그림책을 생성합니다.",
            responses = {@ApiResponse(responseCode = "202", description = "그림책 생성 요청 접수")}
    )
    public ResponseEntity<Map<String, Object>> createTale(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody TaleCreateRequestDto requestDto
    ) {
        if (userDetails == null) {
            throw new UserNotFoundException();
        }

        String email = userDetails.getUsername();
        Long taleId = taleService.createTale(email, requestDto);

        Map<String, Object> body = new HashMap<>();
        body.put("message", "그림책 생성 요청이 접수되었습니다.");
        body.put("tale_id", taleId);
        body.put("status_url", "/tales/" + taleId + "/status");

        return ResponseEntity.accepted()
                .header("Location", "/tales/" + taleId + "/status")
                .body(body);
    }

    @GetMapping
    @Operation(
            summary = "그림책 목록 조회(필터/정렬)",
            description = "정렬/sort, 주제/subject_id, 페이지/size로 그림책 목록을 조회합니다. 로그인 시 사용자 맞춤 정보가 포함될 수 있습니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200", description = "목록 조회 성공",
                            content = @Content(
                                    mediaType = "application/json",
                                    array = @ArraySchema(schema = @Schema(implementation = TaleListResponseDto.class))
                            )
                    )
            }
    )
    @Parameters({
            @Parameter(name = "sort", description = "정렬 기준(popular|latest)", example = "popular"),
            @Parameter(name = "subject_id", description = "주제 ID(0이면 전체)", example = "0"),
            @Parameter(name = "page", description = "페이지(1부터 시작)", example = "1"),
            @Parameter(name = "size", description = "페이지 크기", example = "4")

    })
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
    @Operation(summary = "그림책 단건 조회", description = "그림책 ID로 상세 정보를 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200", description = "조회 성공",
                            content = @Content(mediaType = "application/json", schema = @Schema(implementation = TaleResponseDto.class))
                    ),
                    @ApiResponse(responseCode = "404", description = "그림책을 찾을 수 없음")
            }
    )
    public ResponseEntity<TaleResponseDto> getTaleById(@PathVariable Long taleId) {
        TaleResponseDto result = taleService.getTaleById(taleId);
        return ResponseEntity.ok(result);
    }

    @PutMapping
    @Operation(summary = "그림책 수정", description = "인증된 사용자가 자신의 그림책 정보를 수정합니다.",
            responses = {@ApiResponse(responseCode = "200", description = "수정 성공")}
    )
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
    @Operation(summary = "그림책 삭제", description = "인증된 사용자가 그림책을 삭제합니다.",
            responses = {@ApiResponse(responseCode = "200", description = "삭제 성공")}
    )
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

    @GetMapping("/read/{taleId}")
    public ResponseEntity<TaleReadResponseDto> readTale(
            @PathVariable Long taleId,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        Long currentUserId = null;
        if (userDetails != null) {
            currentUserId = userRepository.findByEmail(userDetails.getUsername())
                    .orElseThrow(UserNotFoundException::new)
                    .getUserId();
        }
        return ResponseEntity.ok(taleService.getTaleForRead(taleId, currentUserId));
    }

    @PostMapping(value = "/custom-cover/{taleId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Void> uploadCustomCover(
            @PathVariable Long taleId,
            @RequestPart("file") MultipartFile file,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        taleService.saveCustomCover(userDetails.getUsername(), taleId, file);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/my-page")
    @Operation(summary = "내 그림책 리스트", description = "로그인한 사용자의 그림책 리스트(공개/비공개, 생성 중 포함)를 최신순으로 조회합니다.")
    public ResponseEntity<Page<TaleListResponseDto>> getMyTales(
            @RequestParam(defaultValue = "latest") String sort,
            @RequestParam(defaultValue = "0") Long subject_id,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "4") int size,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        if (userDetails == null) {
            throw new UserNotFoundException();
        }
        Pageable pageable = PageRequest.of(Math.max(0, page - 1), size);
        String email = userDetails.getUsername();
        Page<TaleListResponseDto> result = taleService.getMyTales(email, sort, subject_id, pageable);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/users/{user_email}")
    @Operation(summary = "다른 사람의 그림책 리스트", description = "해당 이메일 사용자의 공개 및 생성 완료된 그림책 리스트를 최신순으로 조회합니다.")
    public ResponseEntity<Page<TaleListResponseDto>> getUserTales(
            @PathVariable("user_email") String userEmail,
            @RequestParam(defaultValue = "latest") String sort,
            @RequestParam(defaultValue = "0") Long subject_id,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "4") int size
    ) {
        Pageable pageable = PageRequest.of(Math.max(0, page - 1), size);
        Page<TaleListResponseDto> result = taleService.getUserTalesByEmail(userEmail, sort, subject_id, pageable);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/users/nickname/{user_nickname}")
    @Operation(summary = "다른 사람의 그림책 리스트", description = "해당 닉네임 사용자의 공개 및 생성 완료된 그림책 리스트를 최신순으로 조회합니다.")
    public ResponseEntity<Page<TaleListResponseDto>> getUserTalesByNickname(
            @PathVariable("user_nickname") String userNickname,
            @RequestParam(defaultValue = "latest") String sort,
            @RequestParam(defaultValue = "0") Long subject_id,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "4") int size
    ) {
        Pageable pageable = PageRequest.of(Math.max(0, page - 1), size);
        Page<TaleListResponseDto> result = taleService.getUserTalesByNickname(userNickname, sort, subject_id, pageable);

        return ResponseEntity.ok(result);
    }

}
