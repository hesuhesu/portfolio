package com.healingsam.angeljournal.user.member.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

/**
 * 회원 관리자 메모 수정 요청 DTO
 * OWNER 권한 전용
 */
@Data
@Schema(description = "회원 관리자 메모 수정 요청 (OWNER 전용)")
public class MemberAdminMemoModifyReq {

    @Schema(hidden = true)
    private Integer oid;

    @Schema(description = "관리자 메모 (NULL 또는 빈 문자열로 초기화 가능)", example = "특이사항 없음")
    private String adminMemo;
}
