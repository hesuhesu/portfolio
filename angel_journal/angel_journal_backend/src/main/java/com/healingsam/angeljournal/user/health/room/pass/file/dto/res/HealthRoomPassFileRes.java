package com.healingsam.angeljournal.user.health.room.pass.file.dto.res;

import com.healingsam.angeljournal.user.file.enums.FileType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class HealthRoomPassFileRes {

    @Schema(description = "pk")
    private Integer oid;

    @Schema(description = "보건실 입실 확인증 oid")
    private Integer healthRoomPassOid;

    @Schema(description = "파일명(UUID)")
    private String name;

    @Schema(description = "원본 파일명")
    private String originName;

    @Schema(description = "경로")
    private String path;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    @Schema(description = "파일 유형(SIGN)")
    private FileType type;
}