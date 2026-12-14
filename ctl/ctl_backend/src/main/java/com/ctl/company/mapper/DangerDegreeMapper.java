package com.ctl.company.mapper;

import com.ctl.common.entity.DangerDegree;
import com.ctl.common.entity.enums.ProgressDegree;
import com.ctl.company.dto.res.DangerDegreeRes;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface DangerDegreeMapper {

    /** companyId가 null이면 공통 위험도 등급(company_id IS NULL) 조회 */
    List<DangerDegreeRes> findByCompanyId(@Param("companyId") Long companyId);

    /** companyId가 null이면 공통 위험도 등급 단건 조회 */
    Optional<DangerDegree> findByCompanyIdAndDegree(
            @Param("companyId") Long companyId,
            @Param("degree") ProgressDegree degree
    );

    void insertDangerDegree(DangerDegree dangerDegree);

    void updateDangerDegree(DangerDegree dangerDegree);
}
