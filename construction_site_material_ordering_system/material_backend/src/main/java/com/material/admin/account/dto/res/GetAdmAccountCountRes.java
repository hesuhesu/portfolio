package com.material.admin.account.dto.res;

import java.util.List;

import com.material.common.TotalCountRes;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Data
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public class GetAdmAccountCountRes extends TotalCountRes{

	@Schema(description = "계정 목록")
    private List<GetAdmAccountRes> list;
}

