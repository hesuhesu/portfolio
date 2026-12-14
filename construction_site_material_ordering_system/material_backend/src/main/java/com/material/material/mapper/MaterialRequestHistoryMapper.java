package com.material.material.mapper;

import com.material.material.dto.InsertMaterialRequestHistoryData;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface MaterialRequestHistoryMapper {
    void insertMaterialRequestHistory(InsertMaterialRequestHistoryData historyData);
    void insertBatchMaterialRequestHistory(@Param("materialRequestList") List<InsertMaterialRequestHistoryData> historyDataList);
}
