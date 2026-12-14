package com.hanahearing.report;

import com.hanahearing.domain.Audiogram;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CaseReportGenerateRequest {
    private String complain;
    private String action;
    private String record;
    private String plan;

    private String transcript;   // 녹음 원본 텍스트
    private Audiogram audiogram; // 단일 객체

    private String franchiseName; // 센터명
    private String managerName; // 센터장명
}
