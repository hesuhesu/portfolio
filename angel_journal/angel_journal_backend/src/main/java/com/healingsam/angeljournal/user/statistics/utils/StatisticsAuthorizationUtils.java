package com.healingsam.angeljournal.user.statistics.utils;

import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.member.school.mapper.MemberSchoolMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;

/**
 * 통계 모듈 권한 체크 유틸리티
 *
 * Purpose: 통계 조회 시 학교 권한 검증 및 필터링 로직 공통화
 *
 * Pattern: Component (Spring Bean, DI 필요)
 *
 * Usage:
 * <pre>
 * {@code
 * Integer schoolOid = statisticsAuthorizationUtils.validateAndGetSchoolOid(
 *     request.getSchoolOid(),
 *     ao,
 *     authUtils,
 *     memberSchoolMapper
 * );
 * }
 * </pre>
 *
 * Authorization Logic:
 * - OWNER + schoolOid=null → null (전체 조회 허용)
 * - OWNER + schoolOid!=null → requestedOid (요청값 그대로)
 * - ADMIN/USER + schoolOid=null → 첫 번째 권한 학교 (또는 null)
 * - ADMIN/USER + schoolOid!=null → 권한 확인 후 requestedOid (없으면 예외)
 *
 * @author Claude (Refactoring: 2025-11-20)
 * @since 1.0.0
 */
@Component
@RequiredArgsConstructor
public class StatisticsAuthorizationUtils {

    /**
     * 통계 조회 권한 검증 및 학교 OID 필터링
     *
     * 3개 통계 모듈(hospital, grade, all)에서 중복되던 로직을 공통화
     *
     * @param requestedOid 요청한 학교 OID (null 가능)
     * @param ao 인증 객체 (현재 사용자 정보)
     * @param authUtils 권한 체크 유틸리티
     * @param memberSchoolMapper 회원-학교 연결 Mapper
     * @return 필터링된 학교 OID (null=전체 조회)
     * @throws CommonException INVALID_AUTHORIZATION (E999999) - 권한 없는 학교 접근 시
     */
//    public Integer validateAndGetSchoolOid(
//        Integer requestedOid,
//        JwtAuthenticationFilter.AuthenticationObject ao,
//        AuthUtils authUtils,
//        MemberSchoolMapper memberSchoolMapper) {
//
//        boolean isOwner = authUtils.isOwner();
//
//        // Case 1: OWNER가 schoolOid 미지정 → null (전체 조회)
//        if (isOwner && requestedOid == null) {
//            return null;
//        }
//
//        // Case 2: OWNER가 schoolOid 지정 → 요청한 값 반환
//        if (isOwner && requestedOid != null) {
//            return requestedOid;
//        }
//
//        // Case 3: ADMIN/USER (isOwner=false)
//        List<Integer> memberSchoolOids = memberSchoolMapper
//            .selectSchoolOidsByMemberOid(ao.getMember().getOid());
//
//        // Case 3-1: ADMIN/USER가 schoolOid 지정 → 권한 확인
//        if (requestedOid != null) {
//            // OWNER는 모든 학교에 접근 가능 (Case 2에서 이미 처리됨, 방어적 프로그래밍용)
//            if (!isOwner && !memberSchoolOids.contains(requestedOid)) {
//                throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
//            }
//            return requestedOid;
//        }
//
//        // Case 3-2: ADMIN/USER가 schoolOid 미지정 → 첫 번째 학교 반환 (또는 null)
//        return memberSchoolOids.isEmpty() ? null : memberSchoolOids.get(0);
//    }
}
