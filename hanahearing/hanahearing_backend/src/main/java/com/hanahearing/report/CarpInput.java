package com.hanahearing.report;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CarpInput {
    private String complain;
    private String action;
    private String record;
    private String plan;
}
