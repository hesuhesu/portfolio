package com.healingsam.angeljournal.user.treatment.log.mapper;

import com.healingsam.angeljournal.user.domain.TreatmentLog;
import com.healingsam.angeljournal.user.treatment.log.dto.req.DiaryClosingInfo;
import com.healingsam.angeljournal.user.treatment.log.dto.req.TreatmentInfoReq;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface TreatmentLogMapper {

    Optional<TreatmentLog> selectByOid(int oid);

    DiaryClosingInfo selectDiaryClosing(Integer diaryLogOid);

    Optional<TreatmentLog> selectByOidAndSchoolOid(int oid, int schoolOid);

    List<TreatmentLog> selectByDiaryLogOid(int diaryLogOid);

    int insertTreatment(TreatmentInfoReq treatmentInfoReq);

    int insertTreatment2(TreatmentLog treatmentLog);

    int updateAsDelete(int oid);

    int updateTreatmentLogContent(TreatmentLog treatmentLog);

    int updateAsActive(int oid);

    int deleteByOid(int oid);
}
