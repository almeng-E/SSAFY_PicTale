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
import com.pictale.sentence.domain.Sentence;
import com.pictale.sentence.dto.response.SentenceResponseDto;
import com.pictale.subject.domain.Subject;
import com.pictale.subject.repository.SubjectRepository;
import com.pictale.user.domain.User;
import com.pictale.user.repository.UserRepository;
import com.pictale.word.domain.Word;
import com.pictale.word.dto.response.WordDetailResponseDto;
import com.pictale.wordimage.domain.WordImage;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.ArrayList;

@Service
@RequiredArgsConstructor
@Transactional
public class ScenarioServiceImpl implements ScenarioService {

    private final ScenarioRepository scenarioRepository;
    private final SubjectRepository subjectRepository;
    private final UserRepository userRepository;
    private final ElementRepository elementRepository;

    @Override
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
    @Transactional(readOnly = true)
    public ScenarioResponseDto getScenarioById(Long scenarioId, Long userId) {
        Scenario scenario = getOwnedScenarioOrThrow(scenarioId, userId);

        String subjectName = scenario.getSubject().getSubjectName();
        List<SceneResponseDto> sceneDtos = new ArrayList<>();

        for (Scene scene : scenario.getScenes()) {
            List<SentenceResponseDto> sentenceDtos = new ArrayList<>();

            for (Sentence sentence : scene.getSentences()) {
                List<Element> elementList = elementRepository.findBySentenceIdOrderByWordSeq(sentence.getSentenceId());

                List<ElementResponseDto> elementResponseDtos = elementList.stream()
                        .map(element -> {
                            Word word = element.getWord();
                            WordImage wordImage = element.getWordImage();
                            WordDetailResponseDto wordDto = WordDetailResponseDto.of(word, wordImage);
                            return new ElementResponseDto(wordDto, element.getWordSeq());
                        })
                        .toList();

                sentenceDtos.add(new SentenceResponseDto(
                        sentence.getSentenceId(),
                        sentence.getSentenceSeq(),
                        elementResponseDtos
                ));
            }

            sceneDtos.add(new SceneResponseDto(
                    scene.getSceneSeq(),
                    scene.getTimezone().getTimezoneNameKr(),
                    scene.getPlace().getPlaceNameKr(),
                    sentenceDtos
            ));
        }

        return new ScenarioResponseDto(
                scenario.getScenarioId(),
                scenario.getScenarioName(),
                subjectName,
                sceneDtos
        );
    }

    @Override
    public void updateScenario(ScenarioUpdateRequestDto requestDto, Long userId) {
        Scenario scenario = getOwnedScenarioOrThrow(requestDto.getScenarioId(), userId);

        Subject subject = subjectRepository.findById(requestDto.getSubjectId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 주제입니다."));

        scenario.setScenarioName(requestDto.getScenarioTitle());
        scenario.setSubject(subject);
    }

    @Override
    public void deleteScenario(ScenarioDeleteRequestDto requestDto, Long userId) {
        Scenario scenario = getOwnedScenarioOrThrow(requestDto.getScenarioId(), userId);
        scenarioRepository.delete(scenario);
    }

    // 시나리오 유효성 및 사용자 접근 권한 검증 메서드
    private Scenario getOwnedScenarioOrThrow(Long scenarioId, Long userId) {
        Scenario scenario = scenarioRepository.findById(scenarioId)
                .orElseThrow(ScenarioNotFoundException::new);

        if (!scenario.getUser().getUserId().equals(userId)) {
            throw new AccessDeniedException("접근 권한이 없습니다.");
        }

        return scenario;
    }

}