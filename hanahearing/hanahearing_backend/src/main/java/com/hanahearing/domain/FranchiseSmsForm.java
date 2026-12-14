package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FranchiseSmsForm {
    @Schema(description = "프랜차이즈 SMS 폼 ID")
    private Integer franchiseSmsFormId;

    @Schema(description = "프랜차이즈 ID")
    private Integer franchiseId;

    @Schema(description = "발신자 번호 ID")
    private Integer senderNumbersId;

    @Schema(description = "SMS 템플릿 ID")
    private Integer smsTemplatesId;

    @Schema(description = "삭제 여부")
    private Boolean isDeleted;

    @Schema(description = "삭제 일시")
    private LocalDateTime deletedAt;

    @Schema(description = "SMS 타입 (R: 예약, S: 상담, G: 기기점검, B: 보증만료 등)")
    private String smsType;

    public FranchiseSmsForm(Integer franchiseId, String smsType){
        this.franchiseId = franchiseId;
        this.smsType = smsType;
    }
}
