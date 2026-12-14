package com.material.site.dto.res;

import com.material.common.TotalCountRes;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
public class GetSiteCountRes extends TotalCountRes {
    private List<GetSiteRes> list;
}
