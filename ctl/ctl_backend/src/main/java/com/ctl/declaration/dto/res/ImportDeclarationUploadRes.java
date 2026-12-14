package com.ctl.declaration.dto.res;

import java.time.LocalDateTime;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ImportDeclarationUploadRes {

    private final Long fileId;
    private final String fileName;
    private final int headerCount;
    private final int lineCount;
    private final int insertedSpecCount;
    private final int processedCount;
    private final LocalDateTime uploadedAt;
}
