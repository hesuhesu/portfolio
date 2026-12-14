package com.healingsam.angeljournal.user.file.dto.req;

import com.healingsam.angeljournal.user.file.enums.FileDomain;
import com.healingsam.angeljournal.user.file.enums.FileType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class FileModifyReq {

    @Schema(description = "파일 도메인 타입(종류 지속 추가될 예정)", example = "DIARY_LOG", allowableValues = {
        "DIARY_LOG", "HEALTH_ROOM_PASS", "MEMBER"})
    @NotNull(message = "파일 도메인 정보가 누락되었습니다.")
    private FileDomain fileDomain;

    @Schema(description = "파일 유형(종류 추가될 수 있음", allowableValues = {"SIGN", "IMAGE"})
    @NotNull
    private FileType fileType;

    @Schema(description = "파일 oid(null 이면 생성, 아니면 수정)")
    @NotNull
    private Integer fileOid;

    @Schema(description = "부모 도메인 oid (예: 일지 기록 파일을 업로드 한다면, diary_log의 oid)")
    @NotNull(message = "부모 도메인 정보(oid)가 누락되었습니다.")
    private Integer parentDomainOid;
}