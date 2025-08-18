package com.pictale.sentence.service;

import com.pictale.element.domain.Element;
import com.pictale.element.dto.response.ElementResponseDto;
import com.pictale.element.repository.ElementRepository;
import com.pictale.scene.domain.Scene;
import com.pictale.scene.exception.SceneNotFoundException;
import com.pictale.scene.repository.SceneRepository;

import com.pictale.sentence.domain.Sentence;
import com.pictale.sentence.dto.request.SentenceCreateRequestDto;
import com.pictale.sentence.dto.request.SentenceDeleteRequestDto;
import com.pictale.sentence.dto.request.SentenceUpdateRequestDto;
import com.pictale.sentence.dto.response.SentenceListResponseDto;
import com.pictale.sentence.dto.response.SentenceResponseDto;
import com.pictale.sentence.exception.SentenceNotFoundException;
import com.pictale.sentence.repository.SentenceRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class SentenceServiceImpl implements SentenceService{

    private final ElementRepository elementRepository;
    private final SentenceRepository sentenceRepository;
    private final SceneRepository sceneRepository;

    @Override
    @Transactional
    public Long createSentence(SentenceCreateRequestDto requestDto) {
        Scene scene = sceneRepository.findById(requestDto.getSceneId())
                .orElseThrow(SceneNotFoundException::new);

        Long maxSeq = sentenceRepository.findMaxSentenceSeqBySceneId(scene.getSceneId())
                .orElse(0L);

        Sentence sentence = Sentence.of(maxSeq + 1, scene);

        return sentenceRepository.save(sentence).getSentenceId();
    }

    @Override
    public SentenceListResponseDto getSentencesBySceneId(Long sceneId) {
        List<Sentence> sentenceList = sentenceRepository.findByScene_SceneIdOrderBySentenceSeqAsc(sceneId);

        List<SentenceResponseDto> responseList = sentenceList.stream()
                .map(sentence -> {
                    List<Element> elements = sentence.getElements();
                    List<ElementResponseDto> elementDtos = elements.stream()
                            .map(e -> new ElementResponseDto(e.getWord(), e.getWordSeq()))
                            .toList();

                    return new SentenceResponseDto(sentence, elementDtos);
                })
                .toList();

        return new SentenceListResponseDto(responseList);
    }

    @Override
    @Transactional
    public void updateSentenceSeq(SentenceUpdateRequestDto requestDto) {
        Sentence sentence = sentenceRepository.findById(requestDto.getSentenceId())
                .orElseThrow(SentenceNotFoundException::new);

        Long sceneId = sentence.getScene().getSceneId();
        List<Sentence> sentenceList = sentenceRepository.findByScene_SceneIdOrderBySentenceSeqAsc(sceneId);

        sentenceList.removeIf(s -> s.getSentenceId().equals(requestDto.getSentenceId()));

        int insertIndex = Math.toIntExact(requestDto.getSentenceSeq() - 1);
        insertIndex = Math.max(0, Math.min(insertIndex, sentenceList.size()));
        sentenceList.add(insertIndex, sentence);

        for (int i = 0; i < sentenceList.size(); i++) {
            sentenceList.get(i).updateSentenceSeq((long) i + 1);
        }
    }

    @Override
    @Transactional
    public void deleteSentence(SentenceDeleteRequestDto requestDto) {
        Sentence target = sentenceRepository.findById(requestDto.getSentenceId())
                .orElseThrow(SentenceNotFoundException::new);

        Long sentenceId = target.getSentenceId();
        Long sceneId = target.getScene().getSceneId();
        Long deletedSeq = target.getSentenceSeq();

        elementRepository.deleteBySentence_SentenceId(sentenceId);
        sentenceRepository.delete(target);
        sentenceRepository.compactSeqAfterDelete(sceneId, deletedSeq);
    }
}
