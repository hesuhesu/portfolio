package com.healingsam.angeljournal.owner.adminsettings.user.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "회원 소속 학교 수정 정보")
public class AdminUserSchoolUpdateReq {

    @Schema(description = "학교 OID", example = "123")
    @NotNull(message = "학교 OID는 필수입니다")
    private Integer schoolOid;

    @Schema(description = "학교명", example = "서울초등학교")
    private String schoolName;

    @Schema(description = "사업자번호", example = "123-45-67890")
    // @Size(min = 10, max = 10, message = "사업자번호 형식(10자리)이 올바르지 않습니다")
    private String businessNum;

    @Schema(description = "권한 (관리자 여부)", example = "Y")
    @Pattern(regexp = "^[YN]$", message = "권한은 Y 또는 N만 가능합니다")
    private String adminYn;

}
