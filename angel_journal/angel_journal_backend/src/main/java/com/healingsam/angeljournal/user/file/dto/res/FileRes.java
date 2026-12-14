package com.healingsam.angeljournal.user.file.dto.res;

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
public class FileRes {

    @Schema(description = "oid (pk)")
    private Integer oid;

    @Schema(description = "부모 oid(예를들어, 일지 기록 파일이면, diary_log의 oid")
    private Integer parentDomainOid;

    @Schema(description = "파일 이름(UUID) + 확장자")
    private String name;

    @Schema(description = "파일 원본 이름")
    private String originName;

    @Schema(description = "파일 경로")
    private String path;

    @Schema(description = "파일 크기 (바이트)")
    private Long fileSize;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    @Schema(description = "파일 종류(IMAGE: 이미지)")
    private FileType type;

    @Schema(description = "파일(base64)")
    private String file;

}
