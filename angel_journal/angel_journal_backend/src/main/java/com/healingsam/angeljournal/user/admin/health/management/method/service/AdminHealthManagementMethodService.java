package com.healingsam.angeljournal.user.admin.health.management.method.service;

import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.admin.health.management.method.dto.req.HealthMethodModifyReq;
import com.healingsam.angeljournal.user.admin.health.management.method.dto.req.HealthMethodRemoveReq;
import com.healingsam.angeljournal.user.admin.health.management.method.dto.req.HealthMethodSaveReq;
import com.healingsam.angeljournal.user.admin.health.management.method.dto.res.HealthMethodRes;
import com.healingsam.angeljournal.user.admin.health.management.method.dto.res.HealthMethodSaveRes;
import com.healingsam.angeljournal.user.admin.health.management.method.mapper.AdminHealthManagementMethodMapper;
import com.healingsam.angeljournal.user.domain.AdminHealthManagementMethod;
import com.healingsam.angeljournal.user.domain.MemberSchool;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.member.mapper.MemberMapper;
import java.util.List;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class AdminHealthManagementMethodService {

    private final AdminHealthManagementMethodMapper adminHealthManagementMethodMapper;
    private final MemberMapper memberMapper;
    private final AuthUtils authUtils;

    // oid로 조회
    public HealthMethodRes findByOid(int oid) {

        HealthMethodRes dto = adminHealthManagementMethodMapper.selectByOid(oid).orElseThrow(
                () -> new CommonException(ExceptionCode.ADMIN_HEALTH_MANAGEMENT_METHOD_NOT_FOUND))
            .toDTO();

        authUtils.isSchoolMemberBySchoolOid(dto.getSchoolOid());

        return dto;
    }

    // 학교별 건강관리 쪽지 목록 조회
    public List<HealthMethodRes> findAllHealthMethod(int schoolOid) {

        authUtils.isSchoolMemberBySchoolOid(schoolOid);

        List<AdminHealthManagementMethod> list = adminHealthManagementMethodMapper.selectAll(
            schoolOid);

        return list.stream().map(AdminHealthManagementMethod::toDTO).collect(Collectors.toList());
    }

    // 건강관리 쪽지 생성
    public HealthMethodSaveRes saveHealthMethod(HealthMethodSaveReq request) {

        // 학교 소속 체크
        List<MemberSchool> memberSchools = memberMapper.selectByMemberOidAndSchoolOid(
            request.getMemberOid(), request.getSchoolOid());

        if (memberSchools.isEmpty()) {
            log.error("건강관리 쪽지 생성 실패 - 학교 소속 불일치, memberOid: {}, schoolOid: {}",
                request.getMemberOid(), request.getSchoolOid());
            throw new CommonException(ExceptionCode.SCHOOL_MEMBER_NOT_BELONG);
        }

        AdminHealthManagementMethod entity = request.toEntity();

        int result = adminHealthManagementMethodMapper.insert(entity);

        if (result < 1 || entity.getOid() == null) {
            throw new CommonException(ExceptionCode.ADMIN_HEALTH_MANAGEMENT_METHOD_INSERT_FAILED,
                HttpStatus.INTERNAL_SERVER_ERROR);
        }

        return HealthMethodSaveRes.builder().oid(entity.getOid()).build();
    }

    // 건강관리 쪽지 수정
    public HealthMethodRes modifyHealthMethod(HealthMethodModifyReq request) {

        AdminHealthManagementMethod entity = adminHealthManagementMethodMapper.selectByOid(
            request.getOid()).orElseThrow(
            () -> new CommonException(ExceptionCode.ADMIN_HEALTH_MANAGEMENT_METHOD_NOT_FOUND));

        // 학교 소속 체크
        List<MemberSchool> memberSchools = memberMapper.selectByMemberOidAndSchoolOid(
            request.getMemberOid(), request.getSchoolOid());

        if (memberSchools.isEmpty()) {
            log.error("건강관리 쪽지 수정 실패 - 학교 소속 불일치, memberOid: {}, schoolOid: {}",
                request.getMemberOid(), request.getSchoolOid());
            throw new CommonException(ExceptionCode.SCHOOL_MEMBER_NOT_BELONG);
        }

        entity.setMainSymptom(request.getMainSymptom());
        entity.setTitle(request.getTitle());
        entity.setContent(request.getContent());
        entity.setMemberOid(request.getMemberOid());
//        entity.setSchoolOid(request.getSchoolOid());

        int result = adminHealthManagementMethodMapper.update(entity);

        if (result < 1 || entity.getOid() == null) {
            throw new CommonException(ExceptionCode.ADMIN_HEALTH_MANAGEMENT_METHOD_UPDATE_FAILED,
                HttpStatus.INTERNAL_SERVER_ERROR);
        }

        entity = adminHealthManagementMethodMapper.selectByOid(entity.getOid()).orElseThrow(
            () -> new CommonException(ExceptionCode.ADMIN_HEALTH_MANAGEMENT_METHOD_NOT_FOUND));

        return entity.toDTO();
    }

    // 건강관리 쪽지 삭제
    public void removeHealthMethod(HealthMethodRemoveReq request) {

        adminHealthManagementMethodMapper.selectByOid(
            request.getOid()).orElseThrow(
            () -> new CommonException(ExceptionCode.ADMIN_HEALTH_MANAGEMENT_METHOD_NOT_FOUND));

        // 학교 소속 체크
        List<MemberSchool> memberSchools = memberMapper.selectByMemberOidAndSchoolOid(
            request.getMemberOid(), request.getSchoolOid());

        if (memberSchools.isEmpty()) {
            log.error("건강관리 쪽지 삭제 실패 - 학교 소속 불일치, memberOid: {}, schoolOid: {}",
                request.getMemberOid(), request.getSchoolOid());
            throw new CommonException(ExceptionCode.SCHOOL_MEMBER_NOT_BELONG);
        }

        int result = adminHealthManagementMethodMapper.deleteByOid(request.getOid());

        if (result < 1) {
            throw new CommonException(ExceptionCode.ADMIN_HEALTH_MANAGEMENT_METHOD_DELETE_FAILED,
                HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}