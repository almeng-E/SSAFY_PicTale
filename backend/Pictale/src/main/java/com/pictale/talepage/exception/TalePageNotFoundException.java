package com.pictale.talepage.exception;

public class TalePageNotFoundException extends RuntimeException {
    public TalePageNotFoundException(Long taleId, Long sceneSeq) {
        super("그림책 페이지를 찾을 수 없습니다. tale_id=" + taleId + ", scene_seq=" + sceneSeq);
    }
}