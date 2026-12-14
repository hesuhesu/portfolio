package com.healingsam.angeljournal.user.file.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

@Data
@Builder
public class SavePrepareInfo {

    @Schema(description = "기본 경로 제외 추가 경로")
    private String basePath;
    @Schema(description = "실제 저장될 파일 이름(uuid) + 확장자")
    private String uuid;
    @Schema(description = "파일")
    private MultipartFile file;
}
