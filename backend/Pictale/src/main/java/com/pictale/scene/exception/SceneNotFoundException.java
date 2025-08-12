package com.pictale.scene.exception;

public class SceneNotFoundException extends RuntimeException {
    public SceneNotFoundException() {
        super("존재하지 않는 장면입니다.");
    }
}
