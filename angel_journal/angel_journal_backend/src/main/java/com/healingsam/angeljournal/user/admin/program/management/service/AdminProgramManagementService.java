package com.healingsam.angeljournal.user.admin.program.management.service;

import com.healingsam.angeljournal.user.admin.program.management.dto.req.ProgramSettingModifyReq;
import com.healingsam.angeljournal.user.admin.program.management.dto.res.ProgramSettingRes;
import com.healingsam.angeljournal.user.admin.program.management.enums.ProgramSettingType;
import com.healingsam.angeljournal.user.admin.program.management.mapper.AdminProgramManagementMapper;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.domain.AdminProgramManagement;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class AdminProgramManagementService {

    private final SchoolMapper schoolMapper;
    private final AdminProgramManagementMapper adminProgramManagementMapper;

    // 조회
    public ProgramSettingRes findProgramSetting() {

        AuthenticationObject ao = (AuthenticationObject) SecurityContextHolder.getContext()
            .getAuthentication().getPrincipal();

        int memberOid = ao.getMember().getOid();

        AdminProgramManagement adminProgramManagement = adminProgramManagementMapper.selectByMemberOid(
            memberOid).orElse(null);

        if (adminProgramManagement == null) {
            log.info("프로그램 관리 설정 정보 생성 - member_oid: {}", memberOid);

            adminProgramManagement = AdminProgramManagement.builder().memberOid(memberOid).build();

            adminProgramManagementMapper.insertProgramManagement(adminProgramManagement);

            adminProgramManagement = adminProgramManagementMapper.selectByMemberOid(memberOid)
                .orElseThrow(
                    () -> new CommonException(ExceptionCode.ADMIN_PROGRAM_MANAGEMENT_NOT_FOUND));
        }

        return adminProgramManagement.toDTO();
    }

    // 수정
    public ProgramSettingRes modifyProgramSetting(ProgramSettingModifyReq request) {

        AuthenticationObject ao = (AuthenticationObject) SecurityContextHolder.getContext()
            .getAuthentication().getPrincipal();

        int memberOid = ao.getMember().getOid();

        AdminProgramManagement adminProgramManagement = adminProgramManagementMapper.selectByMemberOid(
            memberOid).orElseThrow(
            () -> new CommonException(ExceptionCode.ADMIN_PROGRAM_MANAGEMENT_NOT_FOUND));

        switch (request.getType()) {
            case ProgramSettingType.BODY_MAP: // 인체도
                if (request.getBodyMapYn() == null) {
                    throw new CommonException(ExceptionCode.ADMIN_PROGRAM_BODY_MAP_YN_MISS);
                }

                adminProgramManagement.setBodyMapYn(request.getBodyMapYn());

                break;
            case ProgramSettingType.LOG_POPUP: // 보건이용기록 팝업표시 유무
                if (request.getLogPopupYn() == null) {
                    throw new CommonException(ExceptionCode.ADMIN_PROGRAM_LOG_POPUP_YN_MISS);
                }

                adminProgramManagement.setLogPopupYn(request.getLogPopupYn());

                break;
            case ProgramSettingType.TIME:
//                if (request.getExitOffsetYn() == null) {
//                    throw new CommonException(ExceptionCode.ADMIN_PROGRAM_TIME_MISS);
//                }

                if (request.getExitTimeYn() == null) {
                    throw new CommonException(ExceptionCode.ADMIN_PROGRAM_EXIT_TIME_MISS);
                }

                adminProgramManagement.setExitOffsetYn(request.getExitOffsetYn());
                adminProgramManagement.setEntryOffsetMin(request.getEntryOffsetMin());
                adminProgramManagement.setExitOffsetMin(request.getExitOffsetMin());
                adminProgramManagement.setExitTimeYn(request.getExitTimeYn());

                break;

            default:
                if (request.getStudentRegistSort() == null
                    || request.getEmployeeRegistSort() == null) {
                    throw new CommonException(ExceptionCode.ADMIN_PROGRAM_SORT_MISS);
                }

                adminProgramManagement.setStudentRegistSort(request.getStudentRegistSort());
                adminProgramManagement.setEmployeeRegistSort(request.getEmployeeRegistSort());
        }

        adminProgramManagementMapper.updateProgramManagement(adminProgramManagement);

        return adminProgramManagement.toDTO();
    }
}
