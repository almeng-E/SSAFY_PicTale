package com.pictale.wordimage.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.common.exception.ErrorCode;
import com.pictale.common.exception.NotFoundException;
import com.pictale.common.image.model.FileType;
import com.pictale.common.image.model.ImageDeleteRequestDto;
import com.pictale.common.image.model.ImageUploadResponse;
import com.pictale.common.image.service.ImageService;
import com.pictale.user.domain.User;
import com.pictale.user.repository.UserRepository;
import com.pictale.word.domain.Word;
import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.word.repository.WordRepository;
import com.pictale.wordimage.domain.WordImage;
import com.pictale.wordimage.dto.request.WordImageDeleteRequestDto;
import com.pictale.wordimage.exception.AiException;
import com.pictale.wordimage.exception.DataPersistenceException;
import com.pictale.wordimage.repository.WordImageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Transactional
public class WordImageServiceImpl implements WordImageService {

    private final WordImageRepository wordImageRepository;
    private final ImageService imageService;
    private final WordRepository wordRepository;
    private final UserRepository userRepository;
    private final WebClient.Builder webClientBuilder;

    @Value("${spring.ai.openai.api-key}")
    private String apiKey;

    @Override
    public void deleteWordImage(WordImageDeleteRequestDto dto, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(UserNotFoundException::new);

        WordImage wordImage = wordImageRepository
                .findByWordImageIdAndUser_UserId(dto.getWordImageId(), user.getUserId())
                .orElseThrow(() -> new AccessDeniedException("본인이 업로드한 이미지만 삭제할 수 있습니다."));

        imageService.deleteImage(
                new ImageDeleteRequestDto(wordImage.getImg(), FileType.WORD)
        );

        wordImageRepository.delete(wordImage);
    }

    @Override
    public WordDetailResponseDto getWordImage(Long wordImageId) {
        if (wordImageId == null || wordImageId <= 0) {
            throw new IllegalArgumentException("wordImageId must be a positive number.");
        }

        WordImage wordImage = wordImageRepository.findById(wordImageId)
                .orElseThrow(() -> new NotFoundException(ErrorCode.INVALID_INPUT_VALUE));
        return WordDetailResponseDto.of(wordImage.getWord(), wordImage);
    }

    @Override
    public void createWordImage(Long wordId, String userEmail, MultipartFile file) {
        System.out.println("서비스 호출");
        ImageUploadResponse uploadResp;
        try {
            uploadResp = imageService.uploadImage(file, FileType.WORD);
        } catch (Exception e) {
            throw new AiException("이미지 업로드에 실패했습니다.", e);
        }
        System.out.println("이미지 저장");

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(UserNotFoundException::new);

        Word word = wordRepository.findById(wordId)
                .orElseThrow(() -> new NotFoundException(ErrorCode.INVALID_INPUT_VALUE));

        String imageCaption = word.getWord();
        System.out.println(uploadResp.getFileUrl());
        if ("등장인물".equals(word.getWordGroup().getWordGroup())) {
            WebClient client = webClientBuilder
                    .baseUrl("https://gms.ssafy.io/gmsapi/api.openai.com/v1")
                    .defaultHeader(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_JSON_VALUE)
                    .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + apiKey)
                    .build();

            Map<String, Object> textPart = Map.of(
                    "type", "text",
                    "text", String.format(
                            "The character in this image is a '%s'. " +
                                    "Please describe their physical appearance in detail, " +
                                    "including hair style and color, facial features, clothing, accessories, posture, and any other notable traits.",
                            word.getWord()
                    )
            );

            Map<String, Object> imagePart = Map.of(
                    "type", "image_url",
                    "image_url", Map.of("url", uploadResp.getFileUrl(), "detail", "low")

            );

            Map<String, Object> body = Map.of(
                    "model", "gpt-4o-mini",
                    "messages", List.of(
                            Map.of(
                                    "role", "developer",
                                    "content", "You are an expert at describing physical appearance of characters in images."
                            ),
                            Map.of(
                                    "role", "user",
                                    "content", List.of(
                                            textPart,
                                            imagePart
                                    )
                            )
                    ),
                    "max_tokens", 300
            );

            try {
                imageCaption = client.post()
                        .uri("/chat/completions")
                        .bodyValue(body)
                        .retrieve()
                        .bodyToMono(JsonNode.class)
                        .map(json -> json.path("choices").get(0)
                                .path("message").path("content")
                                .asText())
                        .block();
                if (imageCaption == null || imageCaption.isBlank()) {
                    throw new AiException("OpenAI로부터 빈 캡션을 받았습니다.");
                }
            } catch (WebClientResponseException we) {
                throw new AiException("AI 서비스 호출 중 에러가 발생했습니다. 상태 코드: " + we.getStatusCode(), we);
            } catch (Exception e) {
                throw new AiException("AI 서비스 호출 중 알 수 없는 오류가 발생했습니다.", e);
            }

        }

        try {
            WordImage wordImage = WordImage.of(
                    uploadResp.getFileUrl(),
                    imageCaption,
                    word,
                    user
            );
            wordImageRepository.save(wordImage);
        } catch (Exception e) {
            throw new DataPersistenceException("단어 이미지 저장에 실패했습니다.", e);
        }
    }

}