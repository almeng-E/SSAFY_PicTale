package com.pictale.scenario.service;

import com.pictale.scenario.domain.Scenario;
import com.pictale.scenario.dto.request.ScenarioCreateRequestDto;
import com.pictale.scenario.dto.request.ScenarioDeleteRequestDto;
import com.pictale.scenario.dto.request.ScenarioUpdateRequestDto;
import com.pictale.scenario.dto.response.ScenarioResponseDto;
import com.pictale.scenario.repository.ScenarioRepository;
import com.pictale.scene.domain.Scene;
import com.pictale.scene.dto.response.SceneResponseDto;
import com.pictale.sentence.domain.Sentence;
import com.pictale.sentence.dto.response.SentenceResponseDto;
import com.pictale.subject.domain.Subject;
import com.pictale.subject.repository.SubjectRepository;
import com.pictale.user.domain.User;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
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

    @Override
    public Long createScenario(ScenarioCreateRequestDto requestDto) {
        Subject subject = subjectRepository.findById(requestDto.getSubjectId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 주제입니다."));

        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String defaultScenarioName = "새 시나리오";
        Scenario scenario = new Scenario(defaultScenarioName, subject, user);

        return scenarioRepository.save(scenario).getScenarioId();
    }

    @Override
    @Transactional(readOnly = true)
    public ScenarioResponseDto getScenarioById(Long scenarioId) {
        Scenario scenario = scenarioRepository.findById(scenarioId)
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 시나리오입니다."));

        String subjectName = scenario.getSubject().getSubjectName();

        List<SceneResponseDto> sceneDtos = new ArrayList<>();

        for (Scene scene : scenario.getScenes()) {
            List<SentenceResponseDto> sentenceDtos = new ArrayList<>();

            for (Sentence sentence : scene.getSentences()) {
                sentenceDtos.add(new SentenceResponseDto(
                        sentence.getSentenceId(),
                        sentence.getSentenceSeq()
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
    public void updateScenario(ScenarioUpdateRequestDto requestDto) {
        Scenario scenario = scenarioRepository.findById(requestDto.getScenarioId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 시나리오입니다."));

        Subject subject = subjectRepository.findById(requestDto.getSubjectId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 주제입니다."));

        scenario.setScenarioName(requestDto.getScenarioTitle());
        scenario.setSubject(subject);
    }

    @Override
    public void deleteScenario(ScenarioDeleteRequestDto requestDto) {
        Scenario scenario = scenarioRepository.findById(requestDto.getScenarioId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 시나리오입니다."));

        scenarioRepository.delete(scenario);
    }

}