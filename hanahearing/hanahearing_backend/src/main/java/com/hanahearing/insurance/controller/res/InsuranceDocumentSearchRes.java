package com.hanahearing.insurance.controller.res;

import com.hanahearing.insurance.dto.InsuranceDocumentDTO;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * 보험서류 검색 응답 DTO
 * 프로젝트 컨벤션에 따른 list + totalCount 패턴
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "보험서류 검색 응답")
public class InsuranceDocumentSearchRes {
    
    @Schema(description = "보험서류 목록")
    private List<InsuranceDocumentDTO> list;
    
    @Schema(description = "전체 개수")
    private int totalCount;
}