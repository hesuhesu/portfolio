package com.healingsam.angeljournal.owner.adminsettings.treatment.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 방문자수 집계 (내부용 DTO)
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VisitorCountDto {
    private String schoolSub;
    private Integer visitCnt;
}
