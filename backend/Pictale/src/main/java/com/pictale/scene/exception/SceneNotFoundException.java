package com.pictale.scene.exception;

import com.pictale.common.exception.ErrorCode;
import com.pictale.common.exception.NotFoundException;

public class SceneNotFoundException extends NotFoundException {
    public SceneNotFoundException() {
        super(ErrorCode.SCENE_NOT_FOUND);
    }
}
