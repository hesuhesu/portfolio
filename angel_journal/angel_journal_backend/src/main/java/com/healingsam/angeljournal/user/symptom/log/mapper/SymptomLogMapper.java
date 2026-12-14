package com.healingsam.angeljournal.user.symptom.log.mapper;

import com.healingsam.angeljournal.user.domain.SymptomLog;
import com.healingsam.angeljournal.user.symptom.dto.res.SymptomRes;
import com.healingsam.angeljournal.user.symptom.log.dto.req.SaveSymptomLogReq;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface SymptomLogMapper {

    Optional<SymptomLog> selectByOid(int oid);

    String findClosedYearIfExists(int diaryLogOid);

    Optional<SymptomLog> selectByOidAndSchoolOid(int oid, int schoolOid);

    List<SymptomLog> selectByDiaryLogOid(int diaryLogOid);

    List<SymptomRes> checkSymptomInfo(String symptomCategoryCode, int schoolOid, int oid,
        String name);

    int insertSymptomLog(SaveSymptomLogReq req);

    int insertSymptomLog2(SymptomLog symptomLog);

    int updateAsDelete(int oid);

    int updateSymptomLogContent(SymptomLog symptomLog);

    int updateAsActive(int oid);

    int deleteByOid(int oid);
}
