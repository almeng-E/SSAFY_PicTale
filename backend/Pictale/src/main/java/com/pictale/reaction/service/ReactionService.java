package com.pictale.reaction.service;

import com.pictale.reaction.dto.request.AddStickerRequestDto;
import com.pictale.reaction.dto.request.GetReactionTableRequestDto;

public interface ReactionService {
    void addStickerToReactionTalbe(String email, AddStickerRequestDto addStickerRequestDto);
    String getReactionTable(GetReactionTableRequestDto reactionTableRequestDto);
}
