package com.healingsam.angeljournal.user.symptom.mapper;

import java.util.List;
import java.util.Optional;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import com.healingsam.angeljournal.user.domain.Symptom;
import com.healingsam.angeljournal.user.symptom.dto.res.SymptomListRes;
import com.healingsam.angeljournal.user.symptom.dto.res.SymptomRes;

@Mapper
public interface SymptomMapper {


    List<SymptomRes> selectBySchoolAndSC(String symptomCategoryCode, int schoolOid);

    Optional<Symptom> selectByOidAndSchool(int oid, int schoolOid);

    List<Symptom> selectBySchool(int schoolOid);

    List<Symptom> selectListByOid(List<Integer> oid);

    Optional<Symptom> selectBaseSymptom(int oid, String symptomCategoryCode);

    List<Symptom> selectBySchoolOidAndCateCode(int schoolOid, String symptomCategoryCode);

    List<Symptom> selectByAll(int oid, int schoolOid, String symptomCategoryCode,
        String symptom);

    List<SymptomListRes> selectSchoolSymptomList(@Param("listForSchoolOid") Integer schoolOid);

    List<Integer> noSymptomSchoolList();

    boolean existsBaseSymptom(int schoolOid);

    int insertBaseSymptom(int schoolOid);

    int insertSymptomDetail(Symptom symptom);

    int insertSymptomDetailBatch(List<Symptom> list);

    int updateSymptomDetail(Symptom symptom);

    int deleteByOidAndSchool(int oid, int schoolOid);

    int deleteAnotherSymptom(List<Integer> list, int schoolOid, String category);

    int deleteBySC(int schoolOid, String symptomCategoryCode);
}
