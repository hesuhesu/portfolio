package com.hanahearing_mobile.common.file;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

/** 공통 파일 서빙 엔드포인트 — /hanahearingFile/{domain}/{key} */
@RestController
@RequiredArgsConstructor
@Tag(name = "공통 파일", description = "파일 다운로드 API")
public class CommonFileController {

    private final CommonFileService commonFileService;

    @GetMapping("/hanahearingFile/{domain}/{key}")
    @Operation(summary = "파일 다운로드", description = "도메인별 파일 테이블에서 파일을 조회하여 반환합니다.")
    public ResponseEntity<Resource> serveFile(
            @PathVariable String domain,
            @PathVariable String key) throws Exception {
        return commonFileService.serveFile(domain, key);
    }
}
