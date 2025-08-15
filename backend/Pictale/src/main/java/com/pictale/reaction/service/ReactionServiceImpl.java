package com.pictale.reaction.service;

import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.reaction.domain.Reaction;
import com.pictale.reaction.dto.request.AddStickerRequestDto;
import com.pictale.reaction.dto.request.GetReactionTableRequestDto;
import com.pictale.reaction.exception.DuplicateReactionException;
import com.pictale.reaction.repository.ReactionRepository;
import com.pictale.sticker.domain.Sticker;
import com.pictale.sticker.repository.StickerRepository;
import com.pictale.tale.domain.Tale;
import com.pictale.tale.repository.TaleRepository;
import com.pictale.user.domain.User;
import com.pictale.user.repository.UserRepository;
import lombok.AllArgsConstructor;
import org.apache.batik.transcoder.TranscoderInput;
import org.apache.batik.transcoder.TranscoderOutput;
import org.apache.batik.transcoder.image.PNGTranscoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.imageio.ImageIO;
import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.*;
import java.net.URL;

@Service
@AllArgsConstructor
@Transactional
public class ReactionServiceImpl implements ReactionService {
    private final ReactionRepository reactionRepository;
    private final TaleRepository taleRepository;
    private final StickerRepository stickerRepository;
    private final UserRepository userRepository;

    @Override
    public void addStickerToReactionTalbe(String email, AddStickerRequestDto addStickerRequestDto) {
        int x = addStickerRequestDto.getX();
        int y = addStickerRequestDto.getY();
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);

        Tale tale = taleRepository.findById(addStickerRequestDto.getTaleId())
                .orElseThrow(() -> new IllegalArgumentException("그림책을 찾을 수 없습니다."));
        String reactionImage = tale.getReactionImg();
        BufferedImage reactionBaseImage;

        if (reactionRepository.existsByUserAndTale(user, tale)) {
            throw new DuplicateReactionException();
        }

        Sticker sticker = stickerRepository.findById(addStickerRequestDto.getStickerId())
                .orElseThrow(() -> new IllegalArgumentException("스티커를 찾을 수 없습니다."));
        String stickerImage = sticker.getStickerImg();
        BufferedImage stickerBaseImage;

        try {
            System.out.println("테스트시작");
            // 배경 이미지 (PNG 등)
            reactionBaseImage = ImageIO.read(new URL(reactionImage));
            System.out.println("리액션테이블 들고오기 성공");
            // SVG 스티커 변환
            if (stickerImage.endsWith(".svg")) {
                stickerBaseImage = convertSVGToBufferedImage(stickerImage);
            } else {
                stickerBaseImage = ImageIO.read(new URL(stickerImage));
            }
            System.out.println("스티커 이미지 들고오기 성공");
        } catch (IOException e) {
            throw new RuntimeException(e);
        }

        // 합성
        Graphics2D graphics2D = reactionBaseImage.createGraphics();
        graphics2D.drawImage(stickerBaseImage, x, y, null);
        graphics2D.dispose();

        System.out.println("ReactionBaseImage: " + reactionBaseImage.getWidth() + "x" + reactionBaseImage.getHeight());
        System.out.println("StickerBaseImage: " + stickerBaseImage.getWidth() + "x" + stickerBaseImage.getHeight());

        // 로컬 저장
        String outputPath = "/data/uploads/reaction/reaction" + tale.getTaleId() + ".png";
        try {
            ImageIO.write(reactionBaseImage, "png", new File(outputPath));
        } catch (IOException e) {
            throw new RuntimeException(e);
        }

        // DB에는 웹 접근 가능한 URL 저장
        String outputUrl = "https://i13b210.p.ssafy.io/uploads/uploads/reaction/reaction" + tale.getTaleId() + ".png";

        Reaction reaction = Reaction.of(sticker, user, tale);
        reactionRepository.save(reaction);
        tale.increaseReactionCount();
        tale.updateReactionImagePath(outputUrl);
        taleRepository.save(tale);
    }

    @Override
    public String getReactionTable(GetReactionTableRequestDto reactionTableRequestDto) {
        Tale tale = taleRepository.findById(reactionTableRequestDto.getTaleId())
                .orElseThrow(() -> new IllegalArgumentException("그림책을 찾을 수 없습니다."));
        return tale.getReactionImg();
    }

    // SVG → BufferedImage 변환
    private BufferedImage convertSVGToBufferedImage(String svgUrl) {
        try {
            URL url = new URL(svgUrl);
            InputStream inputStream = url.openStream();
            TranscoderInput input = new TranscoderInput(inputStream);

            ByteArrayOutputStream ostream = new ByteArrayOutputStream();
            TranscoderOutput output = new TranscoderOutput(ostream);

            PNGTranscoder transcoder = new PNGTranscoder();
            transcoder.transcode(input, output);

            ostream.flush();
            BufferedImage image = ImageIO.read(new ByteArrayInputStream(ostream.toByteArray()));

            inputStream.close();
            ostream.close();

            return image;
        } catch (Exception e) {
            throw new RuntimeException("SVG 변환 실패: " + svgUrl, e);
        }
    }
}