package com.pictale.scene.service;

import com.pictale.element.domain.Element;
import com.pictale.element.dto.response.ElementResponseDto;
import com.pictale.element.repository.ElementRepository;
import com.pictale.scenario.exception.ScenarioNotFoundException;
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

import com.pictale.word.domain.Word;
import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.wordimage.domain.WordImage;
import org.springframework.transaction.annotation.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SceneServiceImpl implements SceneService {

    private final SceneRepository sceneRepository;
    private final SentenceRepository sentenceRepository;
    private final ElementRepository elementRepository;
    private final PlaceRepository placeRepository;
    private final TimezoneRepository timezoneRepository;
    private final ScenarioRepository scenarioRepository;

    @Override
    @Transactional
    public Long createScene(SceneCreateRequestDto requestDto) {
        Scenario scenario = scenarioRepository.findById(requestDto.getScenarioId())
                .orElseThrow(ScenarioNotFoundException::new);

        Place place = placeRepository.findById(requestDto.getPlaceId())
                .orElseThrow(() -> new IllegalArgumentException("해당 장소가 존재하지 않습니다."));

        Timezone timezone = timezoneRepository.findById(requestDto.getTimezoneId())
                .orElseThrow(() -> new IllegalArgumentException("해당 시간대가 존재하지 않습니다."));

        Long scenarioId = scenario.getScenarioId();
        Long maxSeq = sceneRepository.findMaxSceneSeqByScenarioId(scenarioId);
        long currentMax = (maxSeq == null) ? 0L : maxSeq;

        Long desired = requestDto.getSceneSeq();
        long insertSeq = (desired == null)
                ? currentMax + 1
                : Math.max(1L, Math.min(desired, currentMax + 1));

        if (insertSeq <= currentMax) {
            sceneRepository.shiftRightFrom(scenarioId, insertSeq);
        }

        Scene scene = new Scene(scenario, place, timezone, insertSeq);
        sceneRepository.save(scene);
        return scene.getSceneId();
    }

    @Override
    public SceneResponseDto getScene(Long sceneId) {
        Scene scene = sceneRepository.findById(sceneId)
                .orElseThrow(SceneNotFoundException::new);

        List<Sentence> sentenceList = sentenceRepository.findByScene_SceneIdOrderBySentenceSeqAsc(sceneId);

        List<SentenceResponseDto> sentenceResponseDtoList = sentenceList.stream().
                map(sentence -> {
            List<Element> elementList = elementRepository.findBySentenceIdOrderByWordSeq(sentence.getSentenceId());

            List<ElementResponseDto> elementResponseDtoList = elementList.stream()
                    .map(element -> {
                Word word = element.getWord();
                WordImage wordImage = element.getWordImage();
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
    @Transactional
    public void updateScene(SceneUpdateRequestDto requestDto) {
        Scene scene = sceneRepository.findById(requestDto.getSceneId())
                .orElseThrow(SceneNotFoundException::new);

        Place place = placeRepository.findById(requestDto.getPlaceId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 장소입니다."));

        Timezone timezone = timezoneRepository.findById(requestDto.getTimezoneId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 시간대입니다."));

        scene.updateScene(requestDto.getSceneSeq(), timezone, place);
    }

    @Override
    @Transactional
    public void deleteScene(SceneDeleteRequestDto requestDto) {
        Scene target = sceneRepository.findById(requestDto.getSceneId())
                .orElseThrow(SceneNotFoundException::new);

        Long sceneId   = target.getSceneId();
        Long scenarioId = target.getScenario().getScenarioId();
        Long deletedSeq = target.getSceneSeq();

        List<Long> sentenceIds = sentenceRepository.findIdsBySceneId(sceneId);

        if (!sentenceIds.isEmpty()) {
            elementRepository.deleteBySentence_SentenceIdIn(sentenceIds);
            sentenceRepository.deleteByScene_SceneId(sceneId);
        }

        sceneRepository.delete(target);
        sceneRepository.compactSeqAfterDelete(scenarioId, deletedSeq);
    }

}
