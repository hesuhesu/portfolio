package com.hanahearing.report;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AudiogramSummary {
    private Double rightPta;
    private String rightGrade;
    private String rightPattern;

    private Double leftPta;
    private String leftGrade;
    private String leftPattern;

    private Double diff;
    private String remark;
    private String inspectDate;

    public boolean isEmpty() {
        return rightPta == null && leftPta == null;
    }

}
