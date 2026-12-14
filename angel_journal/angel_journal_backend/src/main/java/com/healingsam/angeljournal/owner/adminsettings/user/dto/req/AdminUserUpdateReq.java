package com.healingsam.angeljournal.owner.adminsettings.user.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "회원정보 수정 요청")
public class AdminUserUpdateReq {

    @Schema(description = "학교 정보 목록 (수정할 학교 정보만 포함)")
    @Valid
    private List<AdminUserSchoolUpdateReq> schoolList;

    @Schema(description = "이메일", example = "test@example.com")
    @Email(message = "이메일 형식이 올바르지 않습니다")
    private String email;

    @Schema(description = "관리자 메모")
    private String adminMemo;

}
