package com.pictale.reaction.service;

import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.common.image.config.ImageProperties;
import com.pictale.reaction.domain.Reaction;
import com.pictale.reaction.dto.request.AddStickerRequestDto;
import com.pictale.reaction.dto.request.GetReactionTableRequestDto;
//import com.pictale.reaction.exception.DuplicateReactionException;
import com.pictale.reaction.repository.ReactionRepository;
import com.pictale.sticker.domain.Sticker;
import com.pictale.sticker.repository.StickerRepository;
import com.pictale.tale.domain.Tale;
import com.pictale.tale.repository.TaleRepository;
import com.pictale.user.domain.User;
import com.pictale.user.repository.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.imageio.ImageIO;
import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.File;
import java.io.IOException;
import java.net.URL;
import java.util.ArrayList;
import java.util.List;

@Service
@AllArgsConstructor
@Transactional
public class ReactionServiceImpl implements ReactionService{
    private final ReactionRepository reactionRepository;
    private final TaleRepository taleRepository;
    private final StickerRepository stickerRepository;
    private final UserRepository userRepository;
    private final ImageProperties imageProperties;
    @Override
    public void addStickerToReactionTalbe(String email, AddStickerRequestDto dto) {
        List<Integer> xs = dto.getX();
        List<Integer> ys = dto.getY();
        List<Long> stickerIds = dto.getStickerId();

        if (stickerIds == null || xs == null || ys == null) {
            throw new IllegalArgumentException("좌표와 스티커 목록은 비어있을 수 없습니다.");
        }
        if (!(stickerIds.size() == xs.size() && xs.size() == ys.size())) {
            throw new IllegalArgumentException("stickerId, x, y 리스트의 길이는 같아야 합니다.");
        }

        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);
        Tale tale = taleRepository.findById(dto.getTaleId())
                .orElseThrow(() -> new IllegalArgumentException("그림책을 찾을 수 없습니다."));

        String reactionImageUrl = tale.getReactionImg();
        BufferedImage baseImage;

        try {
            if (reactionImageUrl == null || reactionImageUrl.isBlank()) {
                // 기본 빈 캔버스 생성 (필요에 따라 사이즈 조절)
                baseImage = new BufferedImage(800, 600, BufferedImage.TYPE_INT_ARGB);
            } else {
                BufferedImage readImage = ImageIO.read(new URL(reactionImageUrl));
                // 읽은 이미지가 ARGB가 아닐 경우 복사해서 ARGB로 변환
                if (readImage.getType() != BufferedImage.TYPE_INT_ARGB) {
                    BufferedImage converted = new BufferedImage(readImage.getWidth(), readImage.getHeight(),
                            BufferedImage.TYPE_INT_ARGB);
                    Graphics2D g = converted.createGraphics();
                    g.drawImage(readImage, 0, 0, null);
                    g.dispose();
                    baseImage = converted;
                } else {
                    baseImage = readImage;
                }
            }
        } catch (IOException e) {
            throw new RuntimeException("기존 리액션 이미지 읽기 실패: " + e.getMessage(), e);
        }

        Graphics2D g = baseImage.createGraphics();

        // 저장할 Reaction 객체들 모아두기
        List<Reaction> reactionsToSave = new ArrayList<>();

        for (int i = 0; i < stickerIds.size(); i++) {
            Long sid = stickerIds.get(i);
            int px = xs.get(i)+200;
            int py = ys.get(i)+200;

            Sticker sticker = stickerRepository.findById(sid)
                    .orElseThrow(() -> new IllegalArgumentException("스티커를 찾을 수 없습니다. id=" + sid));

            String stickerImgUrl = sticker.getStickerImg();
            try {
                if (stickerImgUrl == null || stickerImgUrl.isBlank()) {
                    continue;
                }
                BufferedImage stickerImg = ImageIO.read(new URL(stickerImgUrl));
                if (stickerImg == null) {
                    throw new IOException("이미지 읽기 실패: " + stickerImgUrl);
                }
                g.drawImage(stickerImg, px, py, null);

                // Reaction 엔티티는 스티커마다 생성
                Reaction r = Reaction.of(sticker, user, tale);
                reactionsToSave.add(r);

            } catch (IOException ex) {
                // 스티커 하나 실패해도 전체 실패로 할지, 아니면 건너뛸지 정책 결정
                g.dispose();
                throw new RuntimeException("스티커 이미지 처리 실패 (id=" + sid + "): " + ex.getMessage(), ex);
            }
        }

        g.dispose();

        // 출력 파일 경로 준비
        String outputDir = imageProperties.getBasePath() + "/reaction";
        File dir = new File(outputDir);
        if (!dir.exists()) {
            boolean ok = dir.mkdirs();
            if (!ok) throw new RuntimeException("출력 디렉토리 생성 실패: " + outputDir);
        }

        String outputFilename = outputDir + "/reaction" + tale.getTaleId() + ".png";
        try {
            ImageIO.write(baseImage, "png", new File(outputFilename));
        } catch (IOException e) {
            throw new RuntimeException("리액션 이미지 저장 실패: " + e.getMessage(), e);
        }

        // DB 저장 (한 번에)
        if (!reactionsToSave.isEmpty()) {
            reactionRepository.saveAll(reactionsToSave);
            tale.increaseReactionCount();
            tale.updateReactionImagePath(imageProperties.getBaseUrl() + "/reaction/reaction" + tale.getTaleId() + ".png");
            taleRepository.save(tale);
        }
    }

    @Override
    public String getReactionTable(GetReactionTableRequestDto reactionTableRequestDto) {
        Tale tale = taleRepository.findById(reactionTableRequestDto.getTaleId())
                .orElseThrow(() -> new IllegalArgumentException("그림책을 찾을 수 없습니다."));

        return tale.getReactionImg();
    }
}
