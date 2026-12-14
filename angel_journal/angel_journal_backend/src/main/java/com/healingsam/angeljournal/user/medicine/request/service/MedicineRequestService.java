package com.healingsam.angeljournal.user.medicine.request.service;

import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.domain.MedicineRequest;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.medicine.dto.res.MedicineRes;
import com.healingsam.angeljournal.user.medicine.mapper.MedicineMapper;
import com.healingsam.angeljournal.user.medicine.request.dto.req.MedicineRequestModifyReq;
import com.healingsam.angeljournal.user.medicine.request.dto.req.MedicineRequestSaveReq;
import com.healingsam.angeljournal.user.medicine.request.dto.res.MedicineRequestDetailRes;
import com.healingsam.angeljournal.user.medicine.request.dto.res.MedicineRequestSaveRes;
import com.healingsam.angeljournal.user.medicine.request.mapper.MedicineRequestMapper;
import com.healingsam.angeljournal.user.member.mapper.MemberMapper;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.catalina.security.SecurityUtil;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class MedicineRequestService {

    private final MemberMapper memberMapper;
    private final MedicineRequestMapper medicineRequestMapper;
    private final AuthUtils authUtils;


    // 의약품 등록 요청 목록 조회
    public List<MedicineRequestDetailRes> findMedicineRequestList(Integer schoolOid,
        PaginationReq paginationReq) {

        authUtils.isSchoolMemberBySchoolOid(schoolOid);

        return medicineRequestMapper.selectMedicineRequestList(
            schoolOid, paginationReq);
    }

    // 의약품 등록 요청 생성
    public MedicineRequestSaveRes saveMedicineRequest(MedicineRequestSaveReq request) {

        AuthenticationObject ao = authUtils.getPrincipal();

        memberMapper.selectByOid(ao.getMember().getOid()).orElseThrow(() -> new CommonException(
            ExceptionCode.MEMBER_NOT_FOUND));

        MedicineRequest entity = request.toEntity();

        int result = medicineRequestMapper.insertMedicineRequest(entity);
        if (result < 1) {
            throw new CommonException(ExceptionCode.MEDICINE_REQUEST_INSERT_ERROR);
        }

        return MedicineRequestSaveRes.builder().oid(entity.getOid()).state(0).build();
    }

    // 의약품 등록 요청 내용 업데이트
    public void modifyMedicineRequest(MedicineRequestModifyReq request) {

        AuthenticationObject ao = authUtils.getPrincipal();

        memberMapper.selectByOid(ao.getMember().getOid()).orElseThrow(() -> new CommonException(
            ExceptionCode.MEMBER_NOT_FOUND));

        MedicineRequest entity = request.toEntity();

        int result = medicineRequestMapper.updateMedicineRequest(entity);
        if (result < 1) {
            throw new CommonException(ExceptionCode.MEDICINE_REQUEST_UPDATE_ERROR);
        }
    }
}
