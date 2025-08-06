package com.pictale.scene.service;

import com.pictale.element.domain.Element;
import com.pictale.element.dto.response.ElementResponseDto;
import com.pictale.element.repository.ElementRepository;
import com.pictale.scene.domain.Scene;
import com.pictale.scene.dto.request.SceneCreateRequestDto;
import com.pictale.scene.dto.request.SceneDeleteRequestDto;
import com.pictale.scene.dto.request.SceneUpdateRequestDto;
import com.pictale.scene.dto.response.SceneResponseDto;
import com.pictale.scene.exception.SceneNotFoundException;
import com.pictale.scene.repository.SceneRepository;

import com.pictale.place.domain.Place;
import com.pictale.place.repository.PlaceRepository;

import com.pictale.sentence.domain.Sentence;
import com.pictale.sentence.dto.response.SentenceResponseDto;
import com.pictale.sentence.repository.SentenceRepository;
import com.pictale.timezone.domain.Timezone;
import com.pictale.timezone.repository.TimezoneRepository;

import com.pictale.scenario.domain.Scenario;
import com.pictale.scenario.repository.ScenarioRepository;

import com.pictale.user.repository.UserRepository;
import com.pictale.word.domain.Word;
import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.wordimage.domain.WordImage;
import com.pictale.wordimage.repository.WordImageRepository;
import org.springframework.transaction.annotation.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class SceneServiceImpl implements SceneService {

    private final SceneRepository sceneRepository;
    private final SentenceRepository sentenceRepository;
    private final ElementRepository elementRepository;
    private final PlaceRepository placeRepository;
    private final TimezoneRepository timezoneRepository;
    private final ScenarioRepository scenarioRepository;
    private final WordImageRepository wordImageRepository;
    private final UserRepository userRepository;

    @Override
    public void createScene(SceneCreateRequestDto requestDto) {
        Scenario scenario = scenarioRepository.findById(requestDto.getScenarioId())
                .orElseThrow(() -> new IllegalArgumentException("해당 시나리오가 존재하지 않습니다."));

        Place place = placeRepository.findById(requestDto.getPlaceId())
                .orElseThrow(() -> new IllegalArgumentException("해당 장소가 존재하지 않습니다."));

        Timezone timezone = timezoneRepository.findById(requestDto.getTimezoneId())
                .orElseThrow(() -> new IllegalArgumentException("해당 시간대가 존재하지 않습니다."));

        Scene scene = new Scene(
                requestDto.getSceneSeq(),
                timezone,
                place,
                scenario
        );

        sceneRepository.save(scene);
    }

    @Override
    @Transactional(readOnly = true)
    public SceneResponseDto getScene(Long sceneId) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();

        Long currentUserId = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("유저를 찾을 수 없습니다."))
                .getUserId();

        Scene scene = sceneRepository.findById(sceneId)
                .orElseThrow(SceneNotFoundException::new);

        List<Sentence> sentenceList = sentenceRepository.findByScene_SceneIdOrderBySentenceSeqAsc(sceneId);

        List<SentenceResponseDto> sentenceResponseDtoList = sentenceList.stream().map(sentence -> {
            List<Element> elementList = elementRepository.findBySentenceIdOrderByWordSeq(sentence.getSentenceId());

            List<ElementResponseDto> elementResponseDtoList = elementList.stream().map(element -> {
                Word word = element.getWord();
                WordImage wordImage = null;

                if (element.getWordImage() != null) {
                    wordImage = wordImageRepository.findByWordImageIdAndUser_UserId(
                            element.getWordImage().getWordImageId(), currentUserId
                    ).orElse(null);
                }

                WordDetailResponseDto wordDto = WordDetailResponseDto.of(word, wordImage);
                return new ElementResponseDto(wordDto, element.getWordSeq());
            }).toList();

            return new SentenceResponseDto(sentence.getSentenceSeq(), elementResponseDtoList);
        }).toList();

        return new SceneResponseDto(
                scene.getSceneSeq(),
                scene.getTimezone().getTimezoneNameKr(),
                scene.getPlace().getPlaceNameKr(),
                sentenceResponseDtoList
        );
    }

    @Override
    public void updateScene(SceneUpdateRequestDto requestDto) {
        Scene scene = sceneRepository.findById(requestDto.getSceneId())
                .orElseThrow(SceneNotFoundException::new);

        Place place = placeRepository.findById(requestDto.getPlaceId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 장소입니다."));

        Timezone timezone = timezoneRepository.findById(requestDto.getTimezoneId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 시간대입니다."));

        // 값 업데이트
        scene.updateScene(requestDto.getSceneSeq(), timezone, place);
    }

    @Override
    public void deleteScene(SceneDeleteRequestDto requestDto) {
        Scene scene = sceneRepository.findById(requestDto.getSceneId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 장면입니다."));

        sceneRepository.delete(scene);
    }

}
