package com.hanahearing_mobile.mycare.mapper;

import com.hanahearing_mobile.mycare.dto.CareJourneyRow;
import com.hanahearing_mobile.mycare.dto.CareJourneyStepRow;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/** 서비스 여정(service_journey) 조회 — PC ServiceJourneyMapper read-only 서브셋 */
@Mapper
public interface CareJourneyMapper {

	CareJourneyRow selectLatestActiveJourneyByCustomer(@Param("customerId") Long customerId);

	List<CareJourneyStepRow> selectJourneySteps(@Param("serviceJourneyId") Long serviceJourneyId);
}
