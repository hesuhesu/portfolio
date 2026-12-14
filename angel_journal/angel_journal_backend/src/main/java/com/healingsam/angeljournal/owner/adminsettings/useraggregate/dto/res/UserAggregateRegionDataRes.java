package com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 접속자 집계 - 지역별 통계 응답 DTO (테이블1)
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "지역별 접속 통계")
public class UserAggregateRegionDataRes {

    @Schema(description = "연도", example = "2024")
    private Integer year;

    @Schema(description = "월", example = "1")
    private Integer month;

    @Schema(description = "일", example = "15")
    private Integer date;

    @Schema(description = "날짜 표시 문자열 (YYYY년 MM월 DD일)", example = "2024년 1월 15일")
    private String dateStr;

    @Schema(description = "광역지역 (시/도)", example = "서울시")
    private String region01;

    @Schema(description = "기초지역 (구/군)", example = "서초구")
    private String region02;

    @Schema(description = "남성 접속자 수 (useGender=true일 때만)", example = "30")
    private Integer male;

    @Schema(description = "여성 접속자 수 (useGender=true일 때만)", example = "20")
    private Integer female;

    @Schema(description = "기타 성별 접속자 수 (useGender=true일 때만)", example = "20")
    private Integer etc;

    @Schema(description = "전체 접속자 수", example = "50")
    private Integer total;

    @Schema(description = "천사방 회원 OID (실시간 조회 시 성별 정보 조회용)", hidden = true)
    private Integer bang1004MemberOid;

    /**
     * 날짜 문자열 생성
     */
    public void buildDateStr() {
        if (year == null || year == 0) {
            this.dateStr = "실시간 접속중";
            return;
        }

        StringBuilder sb = new StringBuilder();
        sb.append(year).append("년");

        if (month != null && month != 0) {
            sb.append(" ").append(month).append("월");

            if (date != null && date != 0) {
                sb.append(" ").append(date).append("일");
            }
        }

        this.dateStr = sb.toString();
    }

    /**
     * 합계용 초기화
     */
    public static UserAggregateRegionDataRes initializeSummary() {
        return UserAggregateRegionDataRes.builder()
                .dateStr("합계")
                .region01("")
                .region02("")
                .male(0)
                .female(0)
                .total(0)
                .build();
    }
}
