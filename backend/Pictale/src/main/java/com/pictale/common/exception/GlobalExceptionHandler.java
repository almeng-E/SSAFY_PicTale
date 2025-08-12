package com.pictale.common.exception;

import com.pictale.auth.exception.RefreshTokenInvalidException;
import com.pictale.auth.exception.UserNotFoundException;
import com.pictale.common.response.CommonResponse;
import com.pictale.reaction.exception.DuplicateReactionException;
import com.pictale.scenario.exception.ScenarioNotFoundException;
import com.pictale.scene.exception.SceneNotFoundException;
import com.pictale.sentence.exception.SentenceNotFoundException;
import com.pictale.tale.exception.TaleNotFoundException;
import com.pictale.talepage.exception.TalePageNotFoundException;
import com.pictale.user.exception.EmailAlreadyExistsException;
import com.pictale.user.exception.EmailNotRequestedException;
import com.pictale.user.exception.InvalidEmailVerificationTokenException;
import com.pictale.user.exception.NicknameAlreadyExistsException;
import com.pictale.element.exception.ElementNotFoundException;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(CustomException.class)
    public ResponseEntity<CommonResponse<?>> handleCustomException(CustomException ex) {
        ErrorCode errorCode = ex.getErrorCode();
        return ResponseEntity.status(errorCode.getStatus()).body(CommonResponse.error(errorCode.getMessage()));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<CommonResponse<?>> handleException(Exception ex) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(CommonResponse.error("알 수 없는 오류가 발생했습니다."));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<String> handleValidationException(MethodArgumentNotValidException ex) {
        return ResponseEntity.badRequest().body("입력값이 유효하지 않습니다.");
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<String> handleIllegalArgument(IllegalArgumentException ex) {
        String fallback = "잘못된 파라미터입니다.";
        String msg = StringUtils.hasText(ex.getMessage()) ? ex.getMessage() : fallback;
        return ResponseEntity.badRequest().body(msg);
    }

    @ExceptionHandler(UserNotFoundException.class)
    public ResponseEntity<String> handleElementNotFound(UserNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(ex.getMessage());
    }

    @ExceptionHandler(RefreshTokenInvalidException.class)
    public ResponseEntity<?> handleInvalidRefreshToken(RefreshTokenInvalidException ex) {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("error", "invalid_refresh_token", "message", ex.getMessage()));
    }

    @ExceptionHandler(EmailAlreadyExistsException.class)
    public ResponseEntity<?> handleEmailAlreadyExistsException(EmailAlreadyExistsException ex){
        return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(Map.of("error", "Already Exist", "message", ex.getMessage()));
    }

    @ExceptionHandler(NicknameAlreadyExistsException.class)
    public ResponseEntity<?> handleNicknameAlreadyExistsException(NicknameAlreadyExistsException ex){
        return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(Map.of("error", "Already Exist", "message", ex.getMessage()));
    }

    @ExceptionHandler(DuplicateReactionException.class)
    public ResponseEntity<?> handleDuplicateReaction(DuplicateReactionException ex) {
        return ResponseEntity
                .status(HttpStatus.CONFLICT) // 409 Conflict
                .body(Map.of("error", "duplicate_reaction", "message", ex.getMessage()
                ));
    }

    @ExceptionHandler(ElementNotFoundException.class)
    public ResponseEntity<String> handleElementNotFound(ElementNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(ex.getMessage());
    }

    @ExceptionHandler(SentenceNotFoundException.class)
    public ResponseEntity<String> handleElementNotFound(SentenceNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(ex.getMessage());
    }

    @ExceptionHandler(SceneNotFoundException.class)
    public ResponseEntity<String> handleElementNotFound(SceneNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(ex.getMessage());
    }

    @ExceptionHandler(ScenarioNotFoundException.class)
    public ResponseEntity<String> handleElementNotFound(ScenarioNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(ex.getMessage());
    }

    @ExceptionHandler(TaleNotFoundException.class)
    public ResponseEntity<String> handleTaleNotFound(TaleNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
    }

    @ExceptionHandler(TalePageNotFoundException.class)
    public ResponseEntity<String> handleTaleNotFound(TalePageNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
    }

    @ExceptionHandler(EmailNotRequestedException.class)
    public ResponseEntity<?> handleEmailNotRequested(EmailNotRequestedException ex) {
        return ResponseEntity
                .status(HttpStatus.NOT_FOUND)
                .body(Map.of(
                        "error", "email_not_requested",
                        "message", ex.getMessage()
                ));
    }

    @ExceptionHandler(InvalidEmailVerificationTokenException.class)
    public ResponseEntity<?> handleInvalidToken(InvalidEmailVerificationTokenException ex) {
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(Map.of(
                        "error", "invalid_token",
                        "message", ex.getMessage()
                ));
    }
}
