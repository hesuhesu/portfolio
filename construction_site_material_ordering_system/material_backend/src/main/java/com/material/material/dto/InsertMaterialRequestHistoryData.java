package com.material.material.dto;

import io.swagger.v3.oas.annotations.Hidden;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class InsertMaterialRequestHistoryData {
    @Hidden
    private Long historyId;
    private Long materialRequestId;
    private LocalDate changeDate;
    private String changer;
    private String status;
    private String comment;
    private String changerUid;
}
