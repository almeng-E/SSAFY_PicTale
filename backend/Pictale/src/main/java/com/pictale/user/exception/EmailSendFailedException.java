package com.pictale.user.exception;

public class EmailSendFailedException extends RuntimeException{
    public EmailSendFailedException(){
        super("이메일 전송에 실패했습니다. 이메일 주소를 다시 확인해주세요.");
    }
}
