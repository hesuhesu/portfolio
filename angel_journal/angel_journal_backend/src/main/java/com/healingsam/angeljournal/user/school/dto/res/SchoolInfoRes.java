package com.healingsam.angeljournal.user.school.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.healingsam.angeljournal.common.enums.YND;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SchoolInfoRes {

    @Schema(description = "학교 oid")
    private Integer oid;

    @Schema(description = "이름")
    private String schoolName;

    @Schema(description = "학교 병설 포함 구분(A, K, E, M, H)")
    private String type;

    @Schema(description = "학교 구분(K, E, M, H) - 콤마 구분 문자열", example = "'K,E'")
    private String schoolSub;

    @Schema(description = "내 소속 학교 구분 목록 (문자열 리스트)")
    private List<String> mySchoolSubList;

    @Schema(hidden = true)
    @JsonIgnore
    private String schoolSubList;

    @Schema(description = "사업자 번호")
    private String businessNum;

    @Schema(description = "우편번호")
    private String zip;

    @Schema(description = "주소 1")
    private String addr1;

    @Schema(description = "주소 2")
    private String addr2;

    @Schema(description = "메모1(상단 메모 배너1) 이름")
    private String memo1Name;

    @Schema(description = "메모2(상단 메모 배너2) 이름")
    private String memo2Name;

    @Schema(description = "메모3(상단 메모 배너3) 이름")
    private String memo3Name;

    @Schema(description = "메모4(상단 메모 배너4) 이름")
    private String memo4Name;

    @Schema(description = "지역 코드 01")
    private String region01;

    @Schema(description = "지역 코드 02")
    private String region02;

    @Schema(description = "유료 여부 (Y/N)")
    private String paidYn;

    @Schema(description = "주의 사항")
    private String caution;

    @Schema(description = "보건실 연락처")
    private String roomTel;

    @Schema(description = "선생님 정/부 구분(Y: 정, N: 부)")
    private String adminYn;

    @Schema(description = "계정 승인 여부(Y: 승인, N: 대기, D: 거부)")
    private YND approvedYn;
}
