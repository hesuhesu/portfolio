package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.user.file.enums.FileType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.math.BigDecimal;
import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class DiaryLogFile {

    private Integer oid;

    @Schema(description = "일지 기록 oid")
    private Integer diarylogOid;

    @Schema(description = "파일 이름(UUID)")
    private String name;

    @Schema(description = "파일 원본 이름")
    private String originName;

    @Schema(description = "파일 경로")
    private String path;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    @Schema(description = "파일 종류(IMAGE: 이미지)")
    private FileType type;

}