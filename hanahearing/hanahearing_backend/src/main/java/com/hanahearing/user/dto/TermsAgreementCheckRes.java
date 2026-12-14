package com.hanahearing.user.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "약관 동의 확인 응답")
public class TermsAgreementCheckRes {
    @Schema(description = "약관 동의 항목 목록")
    private List<TermsAgreementItem> items;

    @Schema(description = "모든 필수 약관에 동의했는지 여부")
    private Boolean allMandatoryAgreed;
}
