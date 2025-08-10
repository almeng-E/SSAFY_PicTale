package com.pictale.talepage.repository;

import com.pictale.talepage.domain.TalePage;
import com.pictale.talepage.domain.TalePagePk;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TalePageRepository extends JpaRepository<TalePage, TalePagePk> {
    Optional<TalePage> findByTale_TaleIdAndSceneSeq(Long taleId, Long sceneSeq);
    List<TalePage> findAllByTale_TaleIdOrderBySceneSeqAsc(Long taleId);

    void deleteByTale_TaleId(Long taleId);
}
