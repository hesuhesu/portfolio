package com.ctl.progress.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 파트마스터 EAV — Part number / HS CODE 조회 행 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PartMasterHsCompareSource {

    private String partNumber;
    private String hsCode;
}
