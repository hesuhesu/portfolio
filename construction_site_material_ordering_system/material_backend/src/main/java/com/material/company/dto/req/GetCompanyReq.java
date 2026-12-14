package com.material.company.dto.req;

import com.material.common.PaginationReq;

import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetCompanyReq extends PaginationReq{
	
	@Schema(description = "구분 0: 전체, 1: 활성, 2: 비활성 / 전체는 따로 보내지 않아도 됨")
    private String gubun = "" ;
	
	@Schema(description = "검색어")
    private String keyword = "";

}
