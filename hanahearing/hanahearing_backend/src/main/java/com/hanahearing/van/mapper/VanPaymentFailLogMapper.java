package com.hanahearing.van.mapper;

import com.hanahearing.domain.VanPaymentFailLog;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/** VAN 결제 실패 로그 insert 전용. */
@Mapper
public interface VanPaymentFailLogMapper {

	Long insert(VanPaymentFailLog log);

	Long findFranchiseIdBySaleId(@Param("saleId") Long saleId);

	Long findFranchiseIdByExperienceId(@Param("experienceId") Long experienceId);

	Long findFranchiseIdByRepairId(@Param("repairId") Long repairId);
}
