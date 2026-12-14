package com.material.admin.company.dto.res;

import java.util.List;

import com.material.common.TotalCountRes;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Data
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
public class GetAdmCompanyCountRes extends TotalCountRes {

	@Schema(description = "회사 목록")
    private List<GetAdmCompanyRes> list;
	
}

