package com.ctl.sse.controller;

import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.exception.enums.ExceptionEnum;
import com.ctl.common.model.Member;
import com.ctl.sse.service.SseService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@RestController
@RequestMapping("/api/sse")
@RequiredArgsConstructor
@Tag(name = "SSE API")
public class SseController {
    private final SseService sseService;

    /**
     * 운영 리버스 프록시가 Accept 헤더를 바꾸거나 스트림을 버퍼링해도 연결이 유지되도록
     * event-stream 응답과 nginx 버퍼링 해제 헤더를 명시한다.
     */
    @GetMapping("/connect")
    public ResponseEntity<SseEmitter> connect(
            @AuthenticationPrincipal Member member
    ) {
        if (member == null || member.getId() == null) {
            throw new CommonExceptions(ExceptionEnum.INVALID_TOKEN, HttpStatus.UNAUTHORIZED);
        }

        SseEmitter emitter = sseService.connect(member.getId());

        HttpHeaders headers = new HttpHeaders();
        // nginx/IIS가 스트림을 버퍼링하지 않도록 한다. Connection 헤더는 HTTP/2에서 400을 유발할 수 있어 넣지 않는다.
        headers.setCacheControl("no-cache, no-transform");
        headers.set("X-Accel-Buffering", "no");

        return ResponseEntity.ok()
                .headers(headers)
                .contentType(MediaType.TEXT_EVENT_STREAM)
                .body(emitter);
    }
}
