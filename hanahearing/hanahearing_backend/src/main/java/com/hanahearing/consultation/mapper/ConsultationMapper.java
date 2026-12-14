package com.hanahearing.consultation.mapper;

import com.hanahearing.consultation.dto.model.ConsultationCardData;
import com.hanahearing.consultation.dto.model.ConsultationDetailData;
import com.hanahearing.consultation.dto.request.InsertConsultationReq;
import com.hanahearing.consultation.dto.request.UpdateConsultationReq;
import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ConsultationMapper {

	Long insertConsultation(InsertConsultationReq req);

	Long updateConsultation(UpdateConsultationReq req);

	Long deleteConsultation(Long consultationId);

	List<ConsultationCardData> getConsultationForCustomerMiddleCard(GetCustomerMiddleCardReq req);

	ConsultationDetailData getConsultationDetail(Long consultationId);

	Long getFranchiseIdByConsultation(Long consultationId);


	void insultConsultationFile(@Param("consultationId") Long result, @Param("originalFileName") String originalFileName, @Param("gcsPath") String gcsPath);

	void insultConsultationReport(@Param("consultationId") Long result, @Param("report") String report);

	void updateConsultationFile(@Param("consultationId") Long consultationId, @Param("originalFileName") String originalFileName, @Param("gcsPath") String gcsPath);

	String getConsultationGcsUrl(@Param("consultationId") Long consultationId);

	void deleteConsultationFile(@Param("consultationId") Long consultationId);

	void deleteConsultationReport(@Param("consultationId") Long consultationId);
}
