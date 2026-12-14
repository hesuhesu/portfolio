package com.healingsam.angeljournal.user.usage.status.mapper;

import com.healingsam.angeljournal.user.domain.HealthConsultationCard;
import com.healingsam.angeljournal.user.domain.HospitalTransfer;
import com.healingsam.angeljournal.user.usage.status.dto.req.HealthConsultationStudentReq;
import com.healingsam.angeljournal.user.usage.status.dto.req.HighFrequencyStudentReq;
import com.healingsam.angeljournal.user.usage.status.dto.req.HospitalTransferStudentReq;
import com.healingsam.angeljournal.user.usage.status.dto.res.HealthConsultationStudentRes;
import com.healingsam.angeljournal.user.usage.status.dto.res.HighFrequencyStudentRes;
import com.healingsam.angeljournal.user.usage.status.dto.res.HospitalTransferStudentRes;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface UsageStatusMapper {

    List<HighFrequencyStudentRes> selectHighFrequencyStudentList(
        HighFrequencyStudentReq usageStatusHighFrequencyReq);

    List<HospitalTransferStudentRes> selectHospitalTransferStudentList(
        HospitalTransferStudentReq hospitalTransferStudentReq);

    List<HealthConsultationStudentRes> selectHealthConsultationStudentList(
        HealthConsultationStudentReq healthConsultationStudentReq);

    Optional<HospitalTransfer> selectHospitalTransferByOid(int oid);

    Optional<HealthConsultationCard> selectHealthConsultationCardByOid(int oid);

    Optional<HealthConsultationCard> selectHealthConsultationCardLast(int diaryLogOid);

    List<HospitalTransfer> selectHospitalTransferByDiaryLogOid(int diaryLogOid);

    List<HealthConsultationCard> selectHealthConsultationCardByDiaryLogOid(int diaryLogOid);


    int insertHospitalTransfer(HospitalTransfer hospitalTransfer);

    int insertHealthConsultationCard(HealthConsultationCard healthConsultationCard);


    int updateHospitalTransfer(HospitalTransfer hospitalTransfer);

    int updateHealthConsultationCard(HealthConsultationCard healthConsultationCard);
}
