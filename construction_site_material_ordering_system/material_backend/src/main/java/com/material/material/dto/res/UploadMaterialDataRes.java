package com.material.material.dto.res;

import com.material.material.dto.UploadMaterialDataDto;
import com.material.material.dto.UploadResultStatistics;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UploadMaterialDataRes {
    private List<UploadMaterialDataDto> uploadMaterialDataRowList;
    private UploadResultStatistics uploadResultStatistics;
}
