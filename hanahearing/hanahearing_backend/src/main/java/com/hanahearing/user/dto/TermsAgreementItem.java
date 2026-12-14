package com.hanahearing.user.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "개별 약관 동의 상태")
public class TermsAgreementItem {
    @Schema(description = "약관 ID")
    private Integer termsId;

    @Schema(description = "동의 여부")
    private Boolean agreed;

    @Schema(description = "약관 제목 (미동의 시)")
    private String title;

    @Schema(description = "약관 내용 (미동의 시)")
    private String content;

    @Schema(description = "약관 버전 (미동의 시)")
    private String version;

    @Schema(description = "필수 약관 여부 (미동의 시)")
    private Boolean isMandatory;

    // 동의한 약관용 생성자
    public static TermsAgreementItem agreed(Integer termsId) {
        return TermsAgreementItem.builder()
                .termsId(termsId)
                .agreed(true)
                .build();
    }

    // 미동의 약관용 생성자
    public static TermsAgreementItem notAgreed(Integer termsId, String title, String content,
                                                 String version, Boolean isMandatory) {
        return TermsAgreementItem.builder()
                .termsId(termsId)
                .agreed(false)
                .title(title)
                .content(content)
                .version(version)
                .isMandatory(isMandatory)
                .build();
    }
}
