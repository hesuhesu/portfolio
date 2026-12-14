package com.ctl.member.service;

import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.member.dto.MemberUpdateTarget;
import com.ctl.member.dto.req.MemberDetailReq;
import com.ctl.member.dto.req.MyUpdateReq;
import com.ctl.member.dto.res.MemberDetailRes;
import com.ctl.member.mapper.MemberManagementMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.ctl.common.exception.enums.ExceptionEnum.AUTHENTICATION_FAILED;
import static com.ctl.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;

@Service
@RequiredArgsConstructor
@Slf4j
public class MyService {

    private final MemberManagementService memberManagementService;
    private final MemberManagementMapper memberManagementMapper;
    private final PasswordEncoder passwordEncoder;

    /**
     * 토큰 principal의 회원 PK·UUID로 DB에서 내 상세 정보를 조회한다.
     */
    @Transactional(readOnly = true)
    public MemberDetailRes getMyInfo(Member member) {
        requireAuthenticatedMember(member);

        MemberDetailReq detailReq = new MemberDetailReq();
        detailReq.setId(member.getId());
        detailReq.setIdentifyKey(member.getIdentifyKey().trim());

        log.info("내정보 조회 - memberId={}", member.getId());
        MemberDetailRes detail = memberManagementService.getMemberDetail(detailReq);
        // JWT principal role — DB 상세 조회와 별도로 인증 컨텍스트 기준 시스템 역할 노출
        if (member.getRole() != null) {
            detail.setRole(member.getRole().getCode());
        }
        return detail;
    }

    /**
     * 토큰 principal 기준으로 내 정보(이름·직책·부서·전화번호·이메일·비밀번호)를 수정한다.
     * 비밀번호는 입력된 경우에만 변경한다.
     */
    @Transactional
    public MemberDetailRes updateMyInfo(Member member, MyUpdateReq req) {
        requireAuthenticatedMember(member);

        MemberUpdateTarget target = memberManagementMapper.findMemberUpdateTarget(
                        member.getId(),
                        member.getIdentifyKey().trim()
                )
                .orElseThrow(() -> new CommonExceptions(DATA_NOT_FOUND));

        if (!memberManagementMapper.existsDepartmentById(req.getDepartmentId())) {
            log.warn("내정보 수정 실패 - 부서 없음, memberId={}, departmentId={}",
                    member.getId(), req.getDepartmentId());
            throw new CommonExceptions(DATA_NOT_FOUND, " [부서]");
        }

        if (!memberManagementMapper.existsPositionById(req.getPositionId())) {
            log.warn("내정보 수정 실패 - 직책 없음, memberId={}, positionId={}",
                    member.getId(), req.getPositionId());
            throw new CommonExceptions(DATA_NOT_FOUND, " [직책]");
        }

        // member_info: 이름·이메일·전화번호·직책·부서 (입사일은 유지)
        memberManagementMapper.updateMemberInfo(
                target.getMemberInfoId(),
                req.getName().trim(),
                req.getEmail().trim(),
                req.getPhone() != null ? req.getPhone().trim() : "",
                null,
                req.getPositionId(),
                req.getDepartmentId()
        );

        // 비밀번호는 값이 있을 때만 변경
        if (req.getPassword() != null && !req.getPassword().isBlank()) {
            memberManagementMapper.resetMemberPassword(
                    member.getId(),
                    member.getIdentifyKey().trim(),
                    passwordEncoder.encode(req.getPassword())
            );
            log.info("내정보 비밀번호 변경 - memberId={}", member.getId());
        }

        log.info("내정보 수정 완료 - memberId={}", member.getId());
        return getMyInfo(member);
    }

    /** JWT 인증 principal 검증 */
    private void requireAuthenticatedMember(Member member) {
        if (member == null || member.getId() == null || member.getIdentifyKey() == null || member.getIdentifyKey().isBlank()) {
            log.warn("내정보 조회 실패 - 인증 정보 없음");
            throw new CommonExceptions(AUTHENTICATION_FAILED);
        }
    }
}
