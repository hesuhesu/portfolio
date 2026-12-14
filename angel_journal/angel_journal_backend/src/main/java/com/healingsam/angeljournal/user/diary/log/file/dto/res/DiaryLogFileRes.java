package com.healingsam.angeljournal.user.diary.log.file.dto.res;

import com.healingsam.angeljournal.user.file.enums.FileType;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DiaryLogFileRes {

    @Schema(description = "oid (pk)")
    private Integer oid;

    @Schema(description = "diary_lod oid")
    private Integer diaryLogOid;

    @Schema(description = "파일 이름(UUID) + 확장자")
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
