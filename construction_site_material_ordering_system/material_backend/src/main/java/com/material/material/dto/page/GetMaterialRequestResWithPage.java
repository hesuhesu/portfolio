package com.material.material.dto.page;

import com.material.common.TotalCountRes;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder(builderMethodName = "pageBuilder")
public class GetMaterialRequestResWithPage<T> extends TotalCountRes {
    private List<T> res;
}
