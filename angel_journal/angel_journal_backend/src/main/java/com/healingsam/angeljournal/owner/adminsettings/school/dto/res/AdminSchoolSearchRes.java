package com.healingsam.angeljournal.owner.adminsettings.school.dto.res;

import java.time.LocalDateTime;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "학교 검색 결과")
public class AdminSchoolSearchRes {

    @Schema(description = "학교 OID", example = "456")
    private Integer oid;

    @Schema(description = "학교명", example = "희수초등학교")
    private String schoolName;

    @Schema(description = "사업자번호", example = "1234567890")
    private String businessNum;
    
    @Schema(description = "학교 분류", example = "학교타입/A : 병설, 그외 : 일반학교. S :특수학교 ")
    private String type;
    
    @Schema(description = "병설학교", example = "E, M")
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

    @Schema(description = "최초등록일자", example = "2017-12-14 10:01:03")
    private LocalDateTime registDt;
    
    @Schema(description = "최종수정일자", example = "2017-12-14 10:01:03")
    private LocalDateTime updateDt;
    

}
