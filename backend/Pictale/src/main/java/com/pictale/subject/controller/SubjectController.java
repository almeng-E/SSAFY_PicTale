package com.pictale.subject.controller;

import com.pictale.subject.dto.response.SubjectResponseDto;
import com.pictale.subject.service.SubjectServiceImpl;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/subjects")
@Tag(name = "Subject API", description = "주제 관련 API")
public class SubjectController {

    private final SubjectServiceImpl subjectServiceImpl;

    @GetMapping
    @Operation(
            summary = "주제 목록 조회",
            description = "등록된 모든 주제를 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "주제 목록 조회 성공",
                            content = @Content(
                                    mediaType = "application/json",
                                    array = @ArraySchema(schema = @Schema(implementation = SubjectResponseDto.class))
                            )
                    )
            }
    )
    public ResponseEntity<List<SubjectResponseDto>> getSubjects(){
        final List<SubjectResponseDto> subjectResponseDtos = subjectServiceImpl.getAllSubjects();
        return ResponseEntity.ok(subjectResponseDtos);
    }

    @GetMapping("/{subjectId}")
    @Operation(
            summary = "주제 단건 조회",
            description = "주제 ID로 주제를 조회합니다.",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "주제 조회 성공",
                            content = @Content(
                                    mediaType = "application/json",
                                    schema = @Schema(implementation = SubjectResponseDto.class)
                            )
                    )
            }
    )
    @Parameter(name = "subjectId", description = "주제 ID", example = "1", required = true)
    public ResponseEntity<SubjectResponseDto> getSubject(@PathVariable Long subjectId) {
        return ResponseEntity.ok(subjectServiceImpl.getSubjectById(subjectId));
    }

}
