package com.healingsam.angeljournal.common.utils;

import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.diary.log.enums.DiaryLogFlagType;
import com.healingsam.angeljournal.user.diary.log.mapper.DiaryLogMapper;
import com.healingsam.angeljournal.user.diary.mapper.DiaryMapper;
import com.healingsam.angeljournal.user.domain.Diary;
import com.healingsam.angeljournal.user.domain.DiaryLog;
import com.healingsam.angeljournal.user.domain.ExternalPerson;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.external.person.mapper.ExternalPersonMapper;
import com.healingsam.angeljournal.user.medical.PatientType;
import com.healingsam.angeljournal.user.member.mapper.MemberMapper;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import com.healingsam.angeljournal.user.student.mapper.StudentMapper;
import com.healingsam.angeljournal.user.worker.mapper.WorkerMapper;
import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Objects;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

/**
 * 인증/권한 관련 유틸리티 클래스
 *
 * @PreAuthorize에서 사용 가능: - @PreAuthorize("@authUtils.isAdmin()") -
 * @PreAuthorize("@authUtils.isOwner()")
 */
@Component("authUtils")
@RequiredArgsConstructor
public class AuthUtils {

    private final MemberMapper memberMapper;
    private final DiaryMapper diaryMapper;
    private final DiaryLogMapper diaryLogMapper;
    private final StudentMapper studentMapper;
    private final WorkerMapper workerMapper;
    private ExternalPersonMapper externalPersonMapper;

    /**
     * 현재 사용자가 관리자 권한을 가지고 있는지 확인 ROLE_OWNER 또는 ROLE_ADMIN 권한이 있으면 true
     *
     * @return 관리자 권한 여부
     */
    public boolean isAdmin() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || authentication.getAuthorities() == null) {
            return false;
        }
        return authentication.getAuthorities().stream()
            .anyMatch(auth -> "ROLE_ADMIN".equals(auth.getAuthority()) ||
                "ROLE_OWNER".equals(auth.getAuthority()));
    }

    /**
     * 현재 사용자가 오너 권한을 가지고 있는지 확인
     *
     * @return 오너 권한 여부
     */
    public boolean isOwner() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || authentication.getAuthorities() == null) {
            return false;
        }
        return authentication.getAuthorities().stream()
            .anyMatch(auth -> "ROLE_OWNER".equals(auth.getAuthority()));
    }

    public AuthenticationObject getPrincipalNullable() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || authentication.getAuthorities() == null) {
            return null;
        }

        return (AuthenticationObject) authentication.getPrincipal();
    }

    public AuthenticationObject getPrincipal() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || authentication.getAuthorities() == null) {
            throw new CommonException(ExceptionCode.INVALID_AUTHENTICATION);
        }

        return (AuthenticationObject) authentication.getPrincipal();
    }

    /**
     * 학교 소속 여부 체크
     *
     * @return 소속 여부
     */
    public boolean isSchoolMember() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || authentication.getAuthorities() == null) {
            throw new CommonException("인증이 필요합니다.", HttpStatus.UNAUTHORIZED);
        }

        AuthenticationObject ao = (AuthenticationObject) authentication.getPrincipal();

        if (ao.getMember().getAdminYn().equals("Y")) {
            return true;
        }

        HttpServletRequest request =
            ((ServletRequestAttributes) Objects.requireNonNull(RequestContextHolder
                .getRequestAttributes()))
                .getRequest();

        String schoolOid = request.getHeader("schoolOid");
        String schoolSub = request.getHeader("schoolSub");

        if (schoolOid == null) {
            throw new CommonException("접근 권한이 없습니다.", HttpStatus.FORBIDDEN);
        }

        boolean response = memberMapper.checkBelong(ao.getMember().getOid(),
            Integer.parseInt(schoolOid),
            schoolSub == null ? null : SchoolSubType.valueOf(schoolSub));

        if (!response) {
            throw new CommonException("접근 권한이 없습니다.", HttpStatus.FORBIDDEN);
        }

        return true;
    }

    public boolean isSchoolMemberBySchoolOid(Integer schoolOid) {
        if (isOwner()) {
            return true;
        }

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || authentication.getAuthorities() == null) {
            throw new CommonException("인증이 필요합니다.", HttpStatus.UNAUTHORIZED);
        }

        AuthenticationObject ao = (AuthenticationObject) authentication.getPrincipal();

        if (schoolOid == null) {
            throw new CommonException("접근 권한이 없습니다.", HttpStatus.FORBIDDEN);
        }

        boolean response = memberMapper.checkBelong(ao.getMember().getOid(), schoolOid, null);

        if (!response) {
            throw new CommonException("접근 권한이 없습니다.", HttpStatus.FORBIDDEN);
        }

        return true;
    }
}