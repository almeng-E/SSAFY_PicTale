package com.pictale.sticker.repository;

import com.pictale.sticker.domain.Sticker;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StickerRepository extends JpaRepository<Sticker,Long> {
}
