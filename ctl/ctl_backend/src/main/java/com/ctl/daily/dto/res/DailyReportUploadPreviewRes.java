package com.ctl.daily.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.List;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class DailyReportUploadPreviewRes {

    private final String fileName;
    private final String deliveryNo;
    private final int totalDataRows;
    private final LocalDateTime uploadedAt;
    private final String uploaderName;
    private final boolean uploadSuccess;
    private final boolean invDuplicated;

    @Schema(description = "파일 내 중복된 Delivery No + Line No")
    private final List<DailyReportDuplicateKeyRes> duplicatedInFile;

    @Schema(description = "DB에 이미 존재하는 Delivery No + Line No")
    private final List<DailyReportDuplicateKeyRes> duplicatedInDb;
}
