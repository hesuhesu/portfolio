package com.material.mypage.dto.res;

import java.util.List;

import com.material.common.TotalCountRes;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;
import lombok.experimental.SuperBuilder;

@Data
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
public class GetMypageSiteListCountRes extends TotalCountRes {

	@Schema(description = "소속현장 list")
    private List<MyWorkSiteRes> list;

    
}
