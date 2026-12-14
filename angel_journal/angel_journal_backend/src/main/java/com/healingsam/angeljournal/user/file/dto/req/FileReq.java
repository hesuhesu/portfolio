package com.healingsam.angeljournal.user.file.dto.req;

import com.healingsam.angeljournal.user.file.enums.FileDomain;
import com.healingsam.angeljournal.user.file.enums.FileType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class FileReq {


    @Schema(description = "파일 도메인 타입(종류 지속 추가될 예정)", example = "DIARY_LOG", allowableValues = {
        "DIARY_LOG", "HEALTH_ROOM_PASS", "MEMBER"})
    @NotNull(message = "파일 도메인 정보가 누락되었습니다.")
    private FileDomain fileDomain;

    @Schema(description = "파일 유형(종류 추가될 수 있음", allowableValues = {"SIGN", "IMAGE"})
    @NotNull(message = "파일 유형 정보가 누락되었습니다.")
    private FileType fileType;

    @Schema(description = "부모 도메인 oid (예: 일지 기록 파일을 업로드 한다면, diary_log의 oid)")
    @NotNull(message = "부모 도메인 정보(oid)가 누락되었습니다.")
    private Integer parentDomainOid;

    /**
     * 파일 조회용 FileReq 생성 (IMAGE 타입)
     */
    public static FileReq forImageList(FileDomain fileDomain, Integer parentDomainOid) {
        return FileReq.builder()
                .fileDomain(fileDomain)
                .parentDomainOid(parentDomainOid)
                .fileType(FileType.IMAGE)
                .build();
    }
}
