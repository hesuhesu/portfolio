package com.healingsam.angeljournal.owner.adminsettings.school.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "학교 저장 Req")
public class AdminSchoolSaveReq {

    @Schema(description = "학교명", example = "희수초등학교")
    @NotEmpty(message = "학교명을 입력해주세요.")
    private String schoolName;

    @Schema(description = "사업자번호", example = "1234567890")
    // @NotEmpty(message = "사업자번호를 입력해주세요.")
    private String businessNum;
    
    @Schema(description = "학교 종류", example = "학교 종류 (A: 병설, C: 사업체, E: 초등학교, M:중학교, H:고등학교, S:특수학교")
    @NotEmpty(message = "학교종류를 선택해주세요.")
    private String type;
    
    @Schema(description = "병설학교 종류코드", example = "A, K ..")
    private String schoolSub;

    @Schema(description = "우편번호", example = "15541")
    private String zip;

    @Schema(description = "주소1", example = "서울시 동대문구 제기1동")
    @NotEmpty(message = "주소를 입력해주세요.")
    private String addr1;

    @Schema(description = "주소2", example = "도곡로5길")
    private String addr2;
    
    @Schema(description = "지역", example = "서울")
    private String region01;

    @Schema(description = "지역(구)", example = "서초구")
    private String region02;    

}
