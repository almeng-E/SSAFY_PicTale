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
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.attribute.PosixFilePermission;
import java.util.HashSet;
import java.util.Set;

import javax.imageio.ImageIO;
import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.File;
import java.io.IOException;
import java.net.URL;

@Service
@AllArgsConstructor
@Transactional
public class ReactionServiceImpl implements ReactionService{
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
        BufferedImage ReactionBaseImage;

        if (reactionRepository.existsByUserAndTale(user, tale)) {
            throw new DuplicateReactionException();
        }
        System.out.println(user.getUserId());

        Sticker sticker = stickerRepository.findById(addStickerRequestDto.getStickerId())
                .orElseThrow(() -> new IllegalArgumentException("스티커를 찾을 수 없습니다."));
        String stickerImage =  sticker.getStickerImg();
        BufferedImage stickerBaseImage;
        try {
            System.out.println("테스트시작");
            ReactionBaseImage = ImageIO.read(new URL(reactionImage));
            System.out.println("리액션테이블 들고오기 성공");
            stickerBaseImage = ImageIO.read(new URL(stickerImage));
            System.out.println("스티커 이미지 들고오기 성공");

        } catch (IOException e) {
            throw new RuntimeException(e);
        }
        Graphics2D graphics2D = ReactionBaseImage.createGraphics();
        graphics2D.drawImage(stickerBaseImage,x,y,null);
        graphics2D.dispose();

        //https://i13b210.p.ssafy.io/uploads/{폴더명}/{파일이름}"https://i13b210.p.ssafy.io/uploads/uploads/reaction/reaction"+tale.getTaleId()+".png";
        String outputPath = "/data/uploads/reaction/reaction"+tale.getTaleId()+".png";
        try {
            ImageIO.write(ReactionBaseImage, "png", new File(outputPath));

            Path path = Paths.get(outputPath);
            Set<PosixFilePermission> perms = new HashSet<>();
            perms.add(PosixFilePermission.OWNER_READ);
            perms.add(PosixFilePermission.OWNER_WRITE);
            perms.add(PosixFilePermission.GROUP_READ);
            perms.add(PosixFilePermission.GROUP_WRITE);
            perms.add(PosixFilePermission.OTHERS_READ);
            perms.add(PosixFilePermission.OTHERS_WRITE);
            Files.setPosixFilePermissions(path, perms);

        } catch (IOException e) {
            throw new RuntimeException(e);
        }

        Reaction reaction = Reaction.of(sticker,user,tale);
        reactionRepository.save(reaction);
        tale.increaseReactionCount();
        tale.updateReactionImagePath("https://i13b210.p.ssafy.io/uploads/uploads/reaction/reaction"+tale.getTaleId()+".png");
        taleRepository.save(tale);
    }

    @Override
    public String getReactionTable(GetReactionTableRequestDto reactionTableRequestDto) {
        Tale tale = taleRepository.findById(reactionTableRequestDto.getTaleId())
                .orElseThrow(() -> new IllegalArgumentException("그림책을 찾을 수 없습니다."));

        return tale.getReactionImg();
    }
}
