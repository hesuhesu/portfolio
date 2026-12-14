package com.ctl.daily.dto.res;

import java.time.LocalDateTime;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class DailyReportUploadRes {

    private final String fileName;
    private final int insertedCount;
    private final int updatedCount;
    private final int processedCount;
    private final LocalDateTime uploadedAt;
}
