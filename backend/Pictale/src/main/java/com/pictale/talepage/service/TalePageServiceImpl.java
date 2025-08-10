package com.pictale.talepage.service;

import com.pictale.tale.domain.Tale;
import com.pictale.tale.exception.TaleNotFoundException;
import com.pictale.tale.repository.TaleRepository;
import com.pictale.talepage.domain.TalePage;
import com.pictale.talepage.dto.response.TalePageResponseDto;
import com.pictale.talepage.exception.TalePageNotFoundException;
import com.pictale.talepage.repository.TalePageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TalePageServiceImpl implements TalePageService {

    private final TaleRepository taleRepository;
    private final TalePageRepository talePageRepository;

    @Override
    public TalePageResponseDto getTalePage(Long taleId, Long sceneSeq) {
        TalePage page = talePageRepository.findByTale_TaleIdAndSceneSeq(taleId, sceneSeq)
                .orElseThrow(() -> new TalePageNotFoundException(taleId, sceneSeq));

        return TalePageResponseDto.from(page);
    }

    @Override
    public List<TalePageResponseDto> getAllTalePages(Long taleId) {
        Tale tale = taleRepository.findById(taleId)
                .orElseThrow(TaleNotFoundException::new);

        return talePageRepository.findAllByTale_TaleIdOrderBySceneSeqAsc(taleId)
                .stream()
                .map(TalePageResponseDto::from)
                .toList();
    }

}
