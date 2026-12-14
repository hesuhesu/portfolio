package com.hanahearing.report;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class CaseReportPromptBuilder {
    private final PromptTemplateService promptTemplateService;

    public String loadSystemPrompt() {
        return promptTemplateService.loadReportPrompt();
    }

    public String buildUserPrompt(CaseReportGenerateRequest request, AudiogramSummary summary) {
        StringBuilder sb = new StringBuilder();

        sb.append("다음 입력 데이터를 기준으로 비식별화된 상담 케이스 요약을 생성하세요.\n");
        sb.append("출력 시 반드시 시스템 프롬프트의 비식별화 규칙과 출력 형식을 따르세요.\n\n");

        sb.append("[센터 정보]\n");
        sb.append("- 센터명: ").append(nullToEmpty(request.getFranchiseName())).append("\n");
        sb.append("- 센터장명: ").append(nullToEmpty(request.getManagerName())).append("\n\n");

        sb.append("[CARP]\n");
        sb.append("- complain: ").append(nullToEmpty(request.getComplain())).append("\n");
        sb.append("- action: ").append(nullToEmpty(request.getAction())).append("\n");
        sb.append("- record: ").append(nullToEmpty(request.getRecord())).append("\n");
        sb.append("- plan: ").append(nullToEmpty(request.getPlan())).append("\n\n");

        sb.append("[녹음 원본 텍스트]\n");
        sb.append(nullToEmpty(request.getTranscript())).append("\n\n");

        sb.append("[오디오그램]\n");
        if (summary == null || summary.isEmpty()) {
            sb.append("- 청력 프로파일: ANOS 참조\n");
        } else {
            sb.append("- 우측 PTA: ").append(value(summary.getRightPta())).append(" dB\n");
            sb.append("- 우측 등급: ").append(nullToEmpty(summary.getRightGrade())).append("\n");
            sb.append("- 우측 패턴: ").append(nullToEmpty(summary.getRightPattern())).append("\n");
            sb.append("- 좌측 PTA: ").append(value(summary.getLeftPta())).append(" dB\n");
            sb.append("- 좌측 등급: ").append(nullToEmpty(summary.getLeftGrade())).append("\n");
            sb.append("- 좌측 패턴: ").append(nullToEmpty(summary.getLeftPattern())).append("\n");
            sb.append("- 좌우차: ").append(value(summary.getDiff())).append(" dB\n");
            sb.append("- 특이사항: ").append(nullToEmpty(summary.getRemark())).append("\n");
            sb.append("- 검사일: ").append(nullToEmpty(summary.getInspectDate())).append("\n");
        }

        return sb.toString();
    }

    private String nullToEmpty(String value) {
        return value == null ? "" : value;
    }

    private String value(Double value) {
        return value == null ? "ANOS 참조" : String.valueOf(value);
    }
}
