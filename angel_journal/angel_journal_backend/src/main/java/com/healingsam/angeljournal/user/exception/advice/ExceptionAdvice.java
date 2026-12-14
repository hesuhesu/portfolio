package com.healingsam.angeljournal.user.exception.advice;

import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.TokenException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import io.swagger.v3.oas.annotations.Hidden;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.ConstraintViolationException;
import java.nio.file.AccessDeniedException;
import java.util.HashMap;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.TypeMismatchException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.MediaType;
import org.springframework.jdbc.BadSqlGrammarException;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authorization.AuthorizationDeniedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

@Hidden
@Slf4j
@RestControllerAdvice
public class ExceptionAdvice {
    private static final Map<String, String> COLUMN_LABEL_MAP = Map.ofEntries(
        Map.entry("health_memo", "현재건강상태"),
        Map.entry("caution", "주의사항"),
        Map.entry("memo", "비고"),
        Map.entry("disease_name", "병명"),
        Map.entry("disease_history", "병력"),
        Map.entry("treatment", "치료내용"),
        Map.entry("guardian_1_name", "보호자(1) 성명"),
        Map.entry("guardian_1_tel", "보호자(1) 연락처"),
        Map.entry("guardian_2_name", "보호자(2) 성명"),
        Map.entry("guardian_2_tel", "보호자(2) 연락처")
    );

    @ExceptionHandler(CommonException.class)
    public ResponseEntity<Map<String, Object>> commonExceptionHandler(CommonException e) {
        Map<String, Object> result = new HashMap<>();
        result.put("code", e.getCode());
        result.put("message", e.getMessage());

        if (e.getData() != null) { //
            result.put("data", e.getData());
        }

        log.error("Exception occured -", e);
        e.printStackTrace();

        return ResponseEntity.status(e.getHttpStatus()).body(result);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> methodArgumentNotValidExceptionHandler(
        MethodArgumentNotValidException e) {
        Map<String, Object> result = new HashMap<>();
        // TODO: temp code
        result.put("code", "0001");
        result.put("message", e.getBindingResult().getFieldError().getDefaultMessage());

        log.error("Exception occured -", e);
        e.printStackTrace();

        return ResponseEntity.badRequest().body(result);
    }

    @ExceptionHandler(AuthorizationDeniedException.class)
    public ResponseEntity<Map<String, Object>> handleAuthorizationDeniedException(
        AuthorizationDeniedException e) {
        log.error("Exception occured -", e);

        Map<String, Object> result = new HashMap<>();
        result.put("code", "E403");
        result.put("message", "접근 권한이 없습니다.");

        return ResponseEntity.status(403).body(result);
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<Map<String, Object>> handleAccessDeniedException(
        AuthorizationDeniedException e) {
        log.error("Exception occured -", e);

        Map<String, Object> result = new HashMap<>();
        result.put("code", "E403");
        result.put("message", "접근 권한이 없습니다.");

        return ResponseEntity.status(403).body(result);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> handleDefaultException(Exception e, HttpServletRequest request) {
        log.error("Exception occured -", e);

        String accept = request.getHeader("Accept");

        if (accept != null &&
            accept.contains(MediaType.TEXT_EVENT_STREAM_VALUE)) {

            return ResponseEntity.status(500).build();
        }

        Map<String, Object> result = new HashMap<>();
        result.put("code", "9999");
        result.put("message", "서버 내부 오류가 발생했습니다. 고객센터로 문의해주세요.");

        e.printStackTrace();

        return ResponseEntity.status(500).body(result);
    }

    @ExceptionHandler({MethodArgumentTypeMismatchException.class, TypeMismatchException.class})
    public ResponseEntity<Map<String, Object>> handleTypeMismatchException(Exception e) {
        log.error("Exception occured -", e);

        Map<String, Object> result = new HashMap<>();
        result.put("code", "9999");

        String message = "요청 값의 타입이 올바르지 않습니다.";
        if (e instanceof MethodArgumentTypeMismatchException matme) {
            String param = matme.getName(); // 예: "ordersId"
            String requiredType =
                matme.getRequiredType() != null ? matme.getRequiredType().getSimpleName() : "요구 타입";
            Object value = matme.getValue();
            message = String.format("요청 경로의 '%s'는 %s 타입이어야 합니다. (입력값: %s)", param, requiredType,
                String.valueOf(value));
        }
        result.put("message", message);

        return ResponseEntity.badRequest().body(result);
    }

    @ExceptionHandler(TokenException.class)
    public ResponseEntity<Map<String, Object>> tokenExceptionHandler(TokenException e) {
        Map<String, Object> result = new HashMap<>();
        result.put("code", e.getCode());
        result.put("message", e.getMessage());
        result.put("type", e.getType() == null ? null : e.getType());

        if (e.getData() != null) { //
            result.put("data", e.getData());
        }

        log.error("Exception occured -", e);
        e.printStackTrace();

        return ResponseEntity.status(e.getHttpStatus()).body(result);
    }

    @ExceptionHandler({
        DataIntegrityViolationException.class,
        BadSqlGrammarException.class,
        ConstraintViolationException.class
    })
    public ResponseEntity<Map<String, Object>> handleDatabaseException(Exception e) {
        log.error("DB Exception occured -", e);

        Map<String, Object> result = new HashMap<>();
        result.put("code", "E400_DB");
        result.put("message", resolveDbMessage(e));

        return ResponseEntity.badRequest().body(result);
    }

    private String resolveDbMessage(Throwable e) {
        String raw = extractAllMessages(e).toLowerCase();

        Pattern dataTooLongPattern = Pattern.compile("data too long for column '([^']+)'");
        Matcher dataTooLongMatcher = dataTooLongPattern.matcher(raw);
        if (dataTooLongMatcher.find()) {
            String column = dataTooLongMatcher.group(1);
            return String.format(
                "입력값이 너무 깁니다. '%s' 항목 길이를 줄여주세요.",
                toReadableFieldLabel(column)
            );
        }

        Pattern valueTooLongPattern = Pattern.compile("value too long for type character varying\\((\\d+)\\)");
        Matcher valueTooLongMatcher = valueTooLongPattern.matcher(raw);
        if (valueTooLongMatcher.find()) {
            String max = valueTooLongMatcher.group(1);
            return String.format("입력값이 너무 깁니다. 최대 %s자 이내로 입력해주세요.", max);
        }

        if (raw.contains("cannot be null") || raw.contains("not-null property references a null")) {
            return "필수 입력값이 누락되었습니다. 입력값을 확인해주세요.";
        }

        if (raw.contains("duplicate entry") || raw.contains("unique constraint")
            || raw.contains("duplicate key")) {
            return "중복된 값이 있습니다. 이미 등록된 데이터인지 확인해주세요.";
        }

        if (raw.contains("foreign key constraint fails") || raw.contains("violates foreign key")) {
            return "연관된 데이터가 없어 저장할 수 없습니다. 선택한 값을 다시 확인해주세요.";
        }

        return "데이터 저장 중 오류가 발생했습니다. 입력값을 확인해주세요.";
    }

    private String extractAllMessages(Throwable e) {
        StringBuilder sb = new StringBuilder();
        Throwable cur = e;
        while (cur != null) {
            if (cur.getMessage() != null) {
                sb.append(cur.getMessage()).append(" | ");
            }
            cur = cur.getCause();
        }
        return sb.toString();
    }

    private String toReadableFieldLabel(String column) {
        if (column == null || column.isBlank()) {
            return "입력 항목";
        }

        String normalized = column.trim().toLowerCase();

        Matcher consultContent = Pattern.compile("consult_\\d+_content").matcher(normalized);
        if (consultContent.matches()) {
            return "건강 상담 내용 및 지도사항";
        }

        Matcher consultMemo = Pattern.compile("consult_\\d+_memo").matcher(normalized);
        if (consultMemo.matches()) {
            return "상담 비고";
        }

        Matcher consultDate = Pattern.compile("consult_\\d+_date").matcher(normalized);
        if (consultDate.matches()) {
            return "상담 날짜";
        }

        return COLUMN_LABEL_MAP.getOrDefault(normalized, column);
    }
}
