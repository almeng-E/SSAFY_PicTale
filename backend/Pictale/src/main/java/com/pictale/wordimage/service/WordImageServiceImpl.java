package com.pictale.wordimage.service;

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
import com.pictale.word.repository.WordRepository;
import com.pictale.wordimage.domain.WordImage;
import com.pictale.wordimage.dto.request.WordImageDeleteRequestDto;
import com.pictale.wordimage.repository.WordImageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class WordImageServiceImpl implements WordImageService {

    private final WordImageRepository wordImageRepository;
    private final ImageService imageService;
    private final WordRepository wordRepository;
    private final UserRepository userRepository;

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
    public void createWordImage(Long wordId, String userEmail, MultipartFile file) {
        ImageUploadResponse uploadResp = imageService.uploadImage(file, FileType.WORD);

        Optional<User> user = userRepository.findByEmail(userEmail);

        Word word = wordRepository.findById(wordId)
                .orElseThrow(() -> new NotFoundException(ErrorCode.INVALID_INPUT_VALUE));

        //임시값 추후 gpt를 통해 그림에 대한 설명이 첨부될 예정
        String imageCaption = "imageCaption";

        WordImage wordImage = WordImage.of(
                uploadResp.getFileUrl(),
                imageCaption,
                word,
                user.get()
        );

        wordImageRepository.save(wordImage);
    }

}
