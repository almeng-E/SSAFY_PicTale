package com.pictale.scenario.service;

import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.element.domain.Element;
import com.pictale.element.dto.response.ElementResponseDto;
import com.pictale.element.repository.ElementRepository;
import com.pictale.scenario.domain.Scenario;
import com.pictale.scenario.dto.request.ScenarioCreateRequestDto;
import com.pictale.scenario.dto.request.ScenarioDeleteRequestDto;
import com.pictale.scenario.dto.request.ScenarioUpdateRequestDto;
import com.pictale.scenario.dto.response.ScenarioResponseDto;
import com.pictale.scenario.exception.ScenarioNotFoundException;
import com.pictale.scenario.repository.ScenarioRepository;
import com.pictale.scene.domain.Scene;
import com.pictale.scene.dto.response.SceneResponseDto;
import com.pictale.scene.repository.SceneRepository;
import com.pictale.sentence.domain.Sentence;
import com.pictale.sentence.dto.response.SentenceResponseDto;
import com.pictale.sentence.repository.SentenceRepository;
import com.pictale.subject.domain.Subject;
import com.pictale.subject.repository.SubjectRepository;
import com.pictale.tale.repository.TaleRepository;
import com.pictale.user.domain.User;
import com.pictale.user.repository.UserRepository;
import com.pictale.word.dto.response.WordDetailResponseDto;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.LinkedHashMap;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ScenarioServiceImpl implements ScenarioService {

    private final ElementRepository elementRepository;
    private final SentenceRepository sentenceRepository;
    private final SceneRepository sceneRepository;
    private final ScenarioRepository scenarioRepository;
    private final TaleRepository taleRepository;
    private final SubjectRepository subjectRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public Long createScenario(ScenarioCreateRequestDto requestDto, Long userId) {
        Subject subject = subjectRepository.findById(requestDto.getSubjectId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 주제입니다."));

        User user = userRepository.findById(userId)
                .orElseThrow(UserNotFoundException::new);

        String defaultScenarioName = "새 시나리오";

        Scenario scenario = new Scenario(defaultScenarioName, subject, user);
        return scenarioRepository.save(scenario).getScenarioId();
    }

    @Override
    public ScenarioResponseDto getScenarioById(Long scenarioId, Long userId) {
        Scenario scenario = getOwnedScenarioOrThrow(scenarioId, userId);

        List<Scene> scenes = scenario.getScenes();
        List<Long> sceneIds = scenes.stream().map(Scene::getSceneId).toList();

        List<Sentence> sentences = sceneIds.isEmpty() ? List.of()
                : sentenceRepository.findAllBySceneIdsOrderBySceneAndSeq(sceneIds);

        Map<Long, List<Sentence>> sentencesByScene = sentences.stream()
                .collect(Collectors.groupingBy(
                        s -> s.getScene().getSceneId(),
                        LinkedHashMap::new,
                        Collectors.toList()
                ));

        List<Long> sentenceIds = sentences.stream().map(Sentence::getSentenceId).toList();

        List<Element> elements = sentenceIds.isEmpty() ? List.of()
                : elementRepository.findAllBySentenceIdsOrderBySentenceAndSeq(sentenceIds);

        Map<Long, List<Element>> elementsBySentence = elements.stream()
                .collect(Collectors.groupingBy(
                        e -> e.getSentence().getSentenceId(),
                        LinkedHashMap::new,
                        Collectors.toList()
                ));

        List<SceneResponseDto> sceneDtos = scenes.stream()
                .map(sc -> toSceneDto(sc, sentencesByScene, elementsBySentence))
                .toList();

        return new ScenarioResponseDto(
                scenario.getScenarioId(),
                scenario.getScenarioName(),
                scenario.getSubject().getSubjectName(),
                sceneDtos
        );
    }

    private SceneResponseDto toSceneDto(
            Scene scene,
            Map<Long, List<Sentence>> sentencesByScene,
            Map<Long, List<Element>> elementsBySentence
    ) {
        List<SentenceResponseDto> sentenceDtos = sentencesByScene
                .getOrDefault(scene.getSceneId(), List.of())
                .stream()
                .map(s -> toSentenceDto(s, elementsBySentence))
                .toList();

        return new SceneResponseDto(
                scene.getSceneSeq(),
                scene.getTimezone().getTimezoneNameKr(),
                scene.getPlace().getPlaceNameKr(),
                sentenceDtos
        );
    }

    private SentenceResponseDto toSentenceDto(
            Sentence sentence,
            Map<Long, List<Element>> elementsBySentence
    ) {
        List<ElementResponseDto> elementDtos = elementsBySentence
                .getOrDefault(sentence.getSentenceId(), List.of())
                .stream()
                .map(this::toElementDto)
                .toList();

        return new SentenceResponseDto(
                sentence.getSentenceId(),
                sentence.getSentenceSeq(),
                elementDtos
        );
    }

    private ElementResponseDto toElementDto(Element e) {
        WordDetailResponseDto wordDto = WordDetailResponseDto.of(e.getWord(), e.getWordImage());
        return new ElementResponseDto(wordDto, e.getWordSeq());
    }

    @Override
    @Transactional
    public void updateScenario(ScenarioUpdateRequestDto requestDto, Long userId) {
        Scenario scenario = getOwnedScenarioOrThrow(requestDto.getScenarioId(), userId);

        Subject subject = subjectRepository.findById(requestDto.getSubjectId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 주제입니다."));

        scenario.setScenarioName(requestDto.getScenarioTitle());
        scenario.setSubject(subject);
    }

    @Override
    @Transactional
    public void deleteScenario(ScenarioDeleteRequestDto requestDto, Long userId) {
        Scenario scenario = getOwnedScenarioOrThrow(requestDto.getScenarioId(), userId);
        Long scenarioId = scenario.getScenarioId();

        if (taleRepository.existsByScenario_ScenarioId(scenarioId)) {
            throw new IllegalStateException("해당 시나리오를 참조하는 그림책이 있어 삭제할 수 없습니다.");
        }

        elementRepository.deleteAllByScenarioId(scenarioId);
        sentenceRepository.deleteAllByScenarioId(scenarioId);
        sceneRepository.deleteAllByScenarioId(scenarioId);
        scenarioRepository.deleteByIdBulk(scenarioId);
    }

    // 시나리오 유효성 및 사용자 접근 권한 검증
    private Scenario getOwnedScenarioOrThrow(Long scenarioId, Long userId) {
        Scenario scenario = scenarioRepository.findById(scenarioId)
                .orElseThrow(ScenarioNotFoundException::new);

        if (!scenario.getUser().getUserId().equals(userId)) {
            throw new AccessDeniedException("접근 권한이 없습니다.");
        }

        return scenario;
    }

}