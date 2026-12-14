package com.healingsam.angeljournal.user.mytreatment.mapper;

import com.healingsam.angeljournal.user.domain.Mytreatment;
import com.healingsam.angeljournal.user.mytreatment.dto.req.MyTreatmentListReq;
import com.healingsam.angeljournal.user.mytreatment.dto.res.MyTreatmentListNumRes;
import com.healingsam.angeljournal.user.mytreatment.dto.res.MyTreatmentListRes;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface MyTreatmentMapper {

    Optional<Mytreatment> selectByOid(int oid);

    Optional<Mytreatment> selectByOidAndTreatmentNumber(int oid, int treatmentNumber);

    List<Mytreatment> selectByTreatmentNumber(int schoolOid, int treatmentNumber);

    // 최신 treat_no 조회
    MyTreatmentListNumRes selectMaxTreatNo(Integer schoolOid);

    // 특정 treat_no 기준 치료 리스트 조회
    List<MyTreatmentListRes> selectMyTreatmentList(MyTreatmentListReq myTreatmentListReq);

    // 다음 treat_no 조회 (FOR UPDATE)
    Integer selectNextTreatNo(Integer schoolOid);

    // 증상 계통 유효성
    Boolean checkSymptomCategoryValid(int schoolOid, int treatNo);

    void updateTreatNo(List<Integer> list, int treatNo);

    int insertSymptomOid(Integer schoolOid, Integer treatNo, List<Integer> list);

    int insertMyTreatment(Mytreatment mytreatment);

    // 증상 insert (code가 있으면 그대로, 없으면 idx로 select)
    int insertSymptomCode(Integer schoolOid, Integer treatNo, List<String> list);

    int insertSymptom(Integer schoolOid, Integer treatNo, String symptom);

    // 약품 insert
    int insertMedicine(Integer schoolOid, Integer treatNo, Integer medicineOid, String treatment);

    // 치료코드 insert
    int insertTreatmentCode(Integer schoolOid, Integer treatNo, String treatCd, String treatment);

    int deleteMyTreatment(int oid, Integer treatmentNumber);

    int deleteMyTreatmentSchool(int schoolOid, Integer treatmentNumber);

    int deleteList(int schoolOid, List<String> list);

    int deleteSymptomCategory(int treatNo, int schoolOid, String symptomCategoryCode);
}
