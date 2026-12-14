package com.healingsam.angeljournal.user.symptom.service;

import com.healingsam.angeljournal.common.Constant;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.commcode.mapper.CommcodeMapper;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.domain.Symptom;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import com.healingsam.angeljournal.user.school.service.SchoolService;
import com.healingsam.angeljournal.user.symptom.dto.req.SymptomPostReq;
import com.healingsam.angeljournal.user.symptom.dto.req.SymptomPostReq.SymptomList;
import com.healingsam.angeljournal.user.symptom.dto.res.SymptomListRes;
import com.healingsam.angeljournal.user.symptom.dto.res.SymptomRes;
import com.healingsam.angeljournal.user.symptom.mapper.SymptomMapper;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class SymptomService {

    private final SymptomMapper symptomMapper;
    private final SchoolMapper schoolMapper;
    private final CommcodeMapper commcodeMapper;
    private final SchoolService schoolService;
    private final AuthUtils authUtils;

    // 특정 학교에 있는 증상계통별 증상 목록 조회
    public List<SymptomRes> findSymptomListInSchool(String symptomCategoryCode, int schoolOid) {

        authUtils.isSchoolMemberBySchoolOid(schoolOid);
        return symptomMapper.selectBySchoolAndSC(symptomCategoryCode, schoolOid);
    }

    public List<Symptom> findAllSymptom(int schoolOid) {
        return symptomMapper.selectBySchool(schoolOid);
    }

    // 병명 목록
    @Transactional
    public List<SymptomListRes> findAllSymptomList(Integer schoolOid) {

        authUtils.isSchoolMemberBySchoolOid(schoolOid);

        List<SymptomListRes> response = symptomMapper.selectSchoolSymptomList(schoolOid);

        // 계통명 정규화
        response.forEach(
            e -> e.setSymptomCategory(Constant.SC_USED.get(e.getSymptomCategoryCode())));

        // SC_CODE_ORDER 순서에 맞게 정렬
        response.sort((a, b) -> {
            int indexA = Constant.SC_CODE_ORDER.indexOf(a.getSymptomCategoryCode());
            int indexB = Constant.SC_CODE_ORDER.indexOf(b.getSymptomCategoryCode());

            // SC_CODE_ORDER에 없는 경우 맨 뒤로
            if (indexA == -1) {
                indexA = Integer.MAX_VALUE;
            }
            if (indexB == -1) {
                indexB = Integer.MAX_VALUE;
            }

            return Integer.compare(indexA, indexB);
        });

        return response;
    }

    // 기본 병명 추가
    @Transactional
    public void saveBaseSymptom(int schoolOid) {

        if (!symptomMapper.existsBaseSymptom(schoolOid)) {
            symptomMapper.insertBaseSymptom(schoolOid);
        }
    }

    // 병명 생성/수정
    @Transactional
    public List<Symptom> postSymptomDetail(SymptomPostReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        commcodeMapper.selectByCategoryAndCode("SC", request.getSymptomCategoryCode())
            .orElseThrow(() -> new CommonException(ExceptionCode.SYMPTOM_CATEGORY_NOT_FOUND));

        // 해당 계통 모든 병명 조회
        List<SymptomRes> symptomList = symptomMapper.selectBySchoolAndSC(
            request.getSymptomCategoryCode(), request.getSchoolOid());

        // 요청 oid 목록
        List<Integer> reqOidList = request.getList().stream().map(SymptomList::getOid)
            .filter(Objects::nonNull).toList();

        for (SymptomRes symptom : symptomList) {
            if (!reqOidList.contains(symptom.getOid())) {
                symptomMapper.deleteByOidAndSchool(symptom.getOid(), request.getSchoolOid());
            }
        }

        List<Symptom> response = new ArrayList<>();

        for (SymptomList list : request.getList()) {

            Symptom symptom = Symptom.builder().oid(list.getOid())
                .schoolOid(request.getSchoolOid()).symptom(list.getSymptom()).dbsts("A")
                .sympCatecode(request.getSymptomCategoryCode()).orderNum(list.getOrderNum())
                .build();

            response.add(symptom);
        }

        for (Symptom symptom : response) {
            if (symptom.getOid() == null) {
                symptomMapper.insertSymptomDetail(symptom);
            } else {
                symptomMapper.updateSymptomDetail(symptom);
            }
        }

        return response;
    }

    // 삭제
    public void removeSymptomDetail(int oid, int schoolOid) {

        authUtils.isSchoolMemberBySchoolOid(schoolOid);

        Symptom symptom = symptomMapper.selectByOidAndSchool(oid, schoolOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.SYMPTOM_LIST_NOT_CONTAINS));

        int result = symptomMapper.deleteByOidAndSchool(oid, schoolOid);

        if (result < 1) {
            throw new CommonException(ExceptionCode.SYMPTOM_DELETE_FAILED);
        }
    }
}
