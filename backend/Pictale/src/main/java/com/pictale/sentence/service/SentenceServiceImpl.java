package com.pictale.sentence.service;

import com.pictale.scene.domain.Scene;
import com.pictale.scene.repository.SceneRepository;

import com.pictale.sentence.domain.Sentence;
import com.pictale.sentence.dto.request.SentenceCreateRequestDto;
import com.pictale.sentence.dto.request.SentenceDeleteRequestDto;
import com.pictale.sentence.dto.request.SentenceUpdateRequestDto;
import com.pictale.sentence.repository.SentenceRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class SentenceServiceImpl implements SentenceService{

    private final SentenceRepository sentenceRepository;
    private final SceneRepository sceneRepository;

    @Override
    @Transactional
    public Long createSentence(SentenceCreateRequestDto requestDto) {
        Scene scene = sceneRepository.findById(requestDto.getSceneId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 scene_id입니다."));

        Long maxSeq = sentenceRepository.findMaxSentenceSeqBySceneId(scene.getSceneId())
                .orElse(0L);

        Sentence sentence = Sentence.builder()
                .scene(scene)
                .sentenceSeq(maxSeq + 1)
                .build();

        return sentenceRepository.save(sentence).getSentenceId();
    }

    @Override
    @Transactional
    public void updateSentenceSeq(SentenceUpdateRequestDto requestDto) {
        Sentence sentence = sentenceRepository.findById(requestDto.getSentenceId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 sentence_id입니다."));

        sentence.updateSentenceSeq(requestDto.getSentenceSeq());
    }

    @Override
    @Transactional
    public void deleteSentence(SentenceDeleteRequestDto requestDto) {
        Sentence sentence = sentenceRepository.findById(requestDto.getSentenceId())
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 sentence_id입니다."));

        sentenceRepository.delete(sentence);
    }
}
