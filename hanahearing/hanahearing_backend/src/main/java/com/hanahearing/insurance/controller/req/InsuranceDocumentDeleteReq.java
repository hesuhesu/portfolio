package com.hanahearing.insurance.controller.req;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

/**
 * 보험서류 다중 삭제 요청 DTO
 */
@Getter
@Setter
@NoArgsConstructor
public class InsuranceDocumentDeleteReq {
    
    @NotNull(message = "삭제할 보험서류 ID 목록은 필수입니다")
    @Size(min = 1, message = "최소 1개 이상의 ID가 필요합니다")
    private List<Long> list;
    
    public InsuranceDocumentDeleteReq(List<Long> list) {
        this.list = list;
    }
}