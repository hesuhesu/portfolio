package com.healingsam.angeljournal.owner.adminsettings.school.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "회원정보 수정 요청")
public class AdminSchoolUpdateReq {

    @Schema(description = "학교명", example = "희수초등학교")
    private String schoolName;

    @Schema(description = "사업자번호", example = "1234567890")
    private String businessNum;
    
    @Schema(description = "학교 종류", example = "A/E/M/H/S")
    private String type;
    
    @Schema(description = "병설학교 종류코드", example = "A, K")
    private String schoolSub;

    @Schema(description = "우편번호", example = "15541")
    private String zip;

    @Schema(description = "주소1", example = "서울시 동대문구 제기1동")
    private String addr1;

    @Schema(description = "주소2", example = "도곡로5길")
    private String addr2;
    
    @Schema(description = "지역", example = "서울")
    private String region01;

    @Schema(description = "지역(구)", example = "서초구")
    private String region02;

}
