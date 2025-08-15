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
    public void addStickerToReactionTalbe(String email, AddStickerRequestDto addStickerRequestDto) {
        int x = addStickerRequestDto.getX();
        int y = addStickerRequestDto.getY();
        User user = userRepository.findByEmail(email).orElseThrow(UserNotFoundException::new);

        Tale tale = taleRepository.findById(addStickerRequestDto.getTaleId())
                .orElseThrow(() -> new IllegalArgumentException("그림책을 찾을 수 없습니다."));
        String reactionImage = tale.getReactionImg();
        BufferedImage ReactionBaseImage;

//        if (reactionRepository.existsByUserAndTale(user, tale)) {
//            throw new DuplicateReactionException();
//        }

        Sticker sticker = stickerRepository.findById(addStickerRequestDto.getStickerId())
                .orElseThrow(() -> new IllegalArgumentException("스티커를 찾을 수 없습니다."));
        String stickerImage =  sticker.getStickerImg();
        BufferedImage stickerBaseImage;
        try {
            ReactionBaseImage = ImageIO.read(new URL(reactionImage));
            stickerBaseImage = ImageIO.read(new URL(stickerImage));

        } catch (IOException e) {
            throw new RuntimeException(e);
        }
        Graphics2D graphics2D = ReactionBaseImage.createGraphics();
        graphics2D.drawImage(stickerBaseImage,x,y,null);
        graphics2D.dispose();

        String outputPath = imageProperties.getBasePath()+"/reaction/reaction"+tale.getTaleId()+".png";
        try {
            ImageIO.write(ReactionBaseImage, "png", new File(outputPath));
        } catch (IOException e) {
            throw new RuntimeException(e);
        }

        Reaction reaction = Reaction.of(sticker,user,tale);
        reactionRepository.save(reaction);
        tale.increaseReactionCount();
        tale.updateReactionImagePath(imageProperties.getBaseUrl()+"/reaction/reaction"+tale.getTaleId()+".png");
        taleRepository.save(tale);
    }

    @Override
    public String getReactionTable(GetReactionTableRequestDto reactionTableRequestDto) {
        Tale tale = taleRepository.findById(reactionTableRequestDto.getTaleId())
                .orElseThrow(() -> new IllegalArgumentException("그림책을 찾을 수 없습니다."));

        return tale.getReactionImg();
    }
}
