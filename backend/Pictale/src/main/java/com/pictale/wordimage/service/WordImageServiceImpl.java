package com.pictale.wordimage.service;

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
import com.pictale.wordimage.dto.response.WordImageDetailResponseDto;
import com.pictale.wordimage.dto.response.WordImageResponseDto;
import com.pictale.wordimage.repository.WordImageRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class WordImageServiceImpl implements WordImageService {

    private final WordImageRepository wordImageRepository;
    private final ImageService imageService;
    private final WordRepository wordRepository;
    private final UserRepository userRepository;

    @Override
    public WordImageDetailResponseDto getWordImage(Long wordImageId) {
        WordImage wordImage = wordImageRepository.findById(wordImageId)
                .orElseThrow(() -> new EntityNotFoundException("이미지를 찾을 수 없습니다."));

        return WordImageDetailResponseDto.of(wordImage);
    }

    @Override
    public List<WordImageResponseDto> getWordImagesByWordId(Long wordId) {
        List<WordImage> images = wordImageRepository.findAllByWord_WordIdOrderByWordImgSeqAsc(wordId);
        return images.stream()
                .map(WordImageResponseDto::of)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteWordImage(WordImageDeleteRequestDto wordImageDeleteRequestDto) {
        WordImage wordImage = wordImageRepository.findById(wordImageDeleteRequestDto.getWordImageId())
                .orElseThrow(() -> new EntityNotFoundException("이미지를 찾을 수 없습니다."));
        imageService.deleteImage(new ImageDeleteRequestDto(wordImage.getImg(),FileType.WORD));

        wordImageRepository.delete(wordImage);
    }

    @Override
    public void createWordImage(Long wordId, String userEmail, MultipartFile file) {
        ImageUploadResponse uploadResp = imageService.uploadImage(file, FileType.WORD);

        Optional<User> user = userRepository.findByEmail(userEmail);

        Long maxSeq = wordImageRepository.findMaxSeqByUserIdAndWordId(user.get().getUserId(), wordId);

        Word word = wordRepository.findById(wordId)
                .orElseThrow(() -> new NotFoundException(ErrorCode.INVALID_INPUT_VALUE));

        WordImage wordImage = WordImage.of(
                uploadResp.getFileUrl(),
                maxSeq + 1,
                word,
                user.get()
        );

        wordImageRepository.save(wordImage);
    }

}
