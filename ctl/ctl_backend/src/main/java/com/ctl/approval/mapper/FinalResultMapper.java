package com.ctl.approval.mapper;

import com.ctl.common.entity.DailyReportData;
import com.ctl.common.entity.FinalResult;
import com.ctl.company.dto.res.PartMasterRowValueRes;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface FinalResultMapper {

    void insert(FinalResult finalResult);

    /** 동일 progress_status 의 활성(is_delete=0) 건 soft delete */
    int markDeletedByProgressStatusId(@Param("progressStatusId") Long progressStatusId);

    List<DailyReportData> findDailyReportByDeliveryNo(@Param("deliveryNo") String deliveryNo);

    List<Long> findPartMasterRowIdsByPartNumbers(
            @Param("partMasterId") Long partMasterId,
            @Param("partNumberLabel") String partNumberLabel,
            @Param("partNumbers") List<String> partNumbers
    );

    List<PartMasterRowValueRes> findRowValueResByRowIds(@Param("rowIds") List<Long> rowIds);
}
