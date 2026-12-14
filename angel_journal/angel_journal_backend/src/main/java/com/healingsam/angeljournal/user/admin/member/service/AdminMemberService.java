package com.healingsam.angeljournal.user.admin.member.service;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.tenant.CustomRoutingDataSource;
import com.healingsam.angeljournal.user.admin.member.dto.req.MemberAllowDenyReq;
import com.healingsam.angeljournal.user.admin.member.dto.req.MemberSendOutReq;
import com.healingsam.angeljournal.user.admin.member.dto.req.MemberTransferAdminReq;
import com.healingsam.angeljournal.user.admin.member.dto.res.MemberUsingListRes;
import com.healingsam.angeljournal.user.admin.member.dto.res.MemberUsingListRes.MemberInfo;
import com.healingsam.angeljournal.user.admin.member.dto.res.MemberUsingListRes.WaitingMemberInfo;
import com.healingsam.angeljournal.user.admin.member.mapper.AdminMemberMapper;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.bang1004.mapper.Bang1004Mapper;
import com.healingsam.angeljournal.user.domain.Member;
import com.healingsam.angeljournal.user.domain.MemberSchool;
import com.healingsam.angeljournal.user.domain.bang1004.G5Member;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.member.mapper.MemberMapper;
import com.healingsam.angeljournal.user.member.school.mapper.MemberSchoolMapper;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AdminMemberService {

    private final AdminMemberMapper adminMemberMapper;
    private final MemberSchoolMapper memberSchoolMapper;
    private final MemberMapper memberMapper;
    private final Bang1004Mapper bang1004Mapper;
    private final AuthUtils authUtils;

    // 일지 사용 현황 데이터
    public MemberUsingListRes findMemberUsingList(int schoolOid, AuthenticationObject ao) {

        authUtils.isSchoolMemberBySchoolOid(schoolOid);

        MemberUsingListRes response = adminMemberMapper.selectMemberUsingList(schoolOid,
            ao.getMember().getOid());

        // 사용자 목록 중 내 정보 필터링
        List<MemberInfo> list = response.getMemberList().stream()
            .filter(e -> Objects.equals(e.getMemberOid(),
                ao.getMember().getOid())).toList();

        Set<Integer> bangOidList = response.getMemberList().stream()
            .map(MemberInfo::getBang1004MemberOid).collect(
                Collectors.toSet());
        bangOidList.addAll(
            response.getWaitingList().stream().map(WaitingMemberInfo::getBang1004MemberOid).collect(
                Collectors.toSet()));

        CustomRoutingDataSource.setTenant();
        Map<Integer, G5Member> map = bang1004Mapper.selectByIdList(
            bangOidList.stream().toList()).stream().collect(Collectors.toMap(
            G5Member::getMbNo, g5Member -> g5Member));

        response.getMemberList().forEach(e ->
            e.setName(map.get(e.getBang1004MemberOid()).getMbName()));
        response.getWaitingList().forEach(e ->
            e.setName(map.get(e.getBang1004MemberOid()).getMbName()));

        if (list.size() != 1) {
            throw new CommonException(ExceptionCode.SCHOOL_MEMBER_NOT_BELONG);
        }

        MemberInfo my = list.getFirst();

        // 정 권한이 아닌 경우, 대기자 목록 비공개
        if (my.getAdminYn() != YN.Y) {
            response.getWaitingList().clear();
        }

        return response;
    }

    // 사용자 내보내기
    @Transactional
    public void sendOutMember(MemberSendOutReq request, AuthenticationObject ao) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        if (!memberSchoolMapper.isSchoolAdmin(request.getSchoolOid(),
            ao.getMember().getOid())) {
            throw new CommonException(ExceptionCode.MEMBER_SCHOOL_NOT_ADMIN);
        }

        for (int memberOid : request.getMemberOidList()) {

            MemberSchool memberSchool = memberSchoolMapper.selectByMemberAndSchool(memberOid,
                    request.getSchoolOid(), YN.Y)
                .orElseThrow(() -> new CommonException(
                    ExceptionCode.MEMBER_SCHOOL_MEMBER_NOT_FOUND));

            memberMapper.selectByOid(memberOid)
                .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_NOT_FOUND));

            // 관리자는 내보내기 불가
            if (memberSchool.getAdminYn() == YN.Y) {
                throw new CommonException(ExceptionCode.ADMIN_MEMBER_ADMIN_OUT_DENY);
            }

            // 내보내기
            int result = adminMemberMapper.deleteByMemberAndSchool(memberOid,
                request.getSchoolOid());

            if (result < 1) {
                throw new CommonException(ExceptionCode.ADMIN_MEMBER_SEND_OUT_ERROR,
                    HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

    // 관리자 양도
    public void transferAdmin(MemberTransferAdminReq request, AuthenticationObject ao) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        if (!memberSchoolMapper.isSchoolAdmin(request.getSchoolOid(),
            ao.getMember().getOid())) {
            throw new CommonException(ExceptionCode.MEMBER_SCHOOL_NOT_ADMIN);
        }

        MemberSchool beforeMember = memberSchoolMapper.selectByMemberAndSchool(
                request.getMemberOid(),
                request.getSchoolOid(), YN.Y)
            .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_SCHOOL_MEMBER_NOT_FOUND));

        if (beforeMember.getAdminYn() == YN.N) {
            throw new CommonException("선생님(정) 권한을 가진 사용자만 내보내기 기능을 사용할 수 있습니다.",
                HttpStatus.BAD_REQUEST);
        }

        MemberSchool newMember = memberSchoolMapper.selectByMemberAndSchool(
                request.getNewMemberOid(),
                request.getSchoolOid(), YN.Y)
            .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_SCHOOL_MEMBER_NOT_FOUND));

        // 이미 선생님(정) 인 경우
        if (newMember.getAdminYn() == YN.Y) {
            throw new CommonException(ExceptionCode.ADMIN_MEMBER_ALREADY_ADMIN);
        }

        beforeMember.setAdminYn(YN.N);
        newMember.setAdminYn(YN.Y);

        memberSchoolMapper.updateByMemberAndSchool(beforeMember);
        memberSchoolMapper.updateByMemberAndSchool(newMember);
    }

    // 사용 승인/반려
    @Transactional
    public void allowDenyMember(MemberAllowDenyReq request, AuthenticationObject ao) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        if (!memberSchoolMapper.isSchoolAdmin(request.getSchoolOid(),
            ao.getMember().getOid())) {
            throw new CommonException(ExceptionCode.MEMBER_SCHOOL_NOT_ADMIN);
        }

        for (int memberOid : request.getMemberOidList()) {

            MemberSchool memberSchool = memberSchoolMapper.selectByMemberAndSchool(memberOid,
                    request.getSchoolOid(), YN.N)
                .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_SCHOOL_NOT_FOUND));

            // 승인/반려 처리
            memberSchool.setApprovedYn(YN.valueOf(request.getType().name()));

            if (request.getType() == YN.N) {
                int result = memberSchoolMapper.deleteByMemberAndSchool(memberSchool.getMemberOid(),
                    memberSchool.getSchoolOid());

                if (result < 1) {
                    throw new CommonException(ExceptionCode.ADMIN_MEMBER_ALREADY_ADMIN);
                }
            } else {

                int result = memberSchoolMapper.updateByMemberAndSchool(memberSchool);

                if (result < 1) {
                    throw new CommonException(ExceptionCode.ADMIN_MEMBER_ALLOW_ERROR);
                }
            }

//            // 반려의 경우, 승인 대기 목록이 없는 유저는 연동 해제
//            if (request.getType() == YN.N) {
//
//                List<MemberSchool> memberSchoolList = memberSchoolMapper.selectByMember(memberOid);
//
//                if (memberSchoolList.isEmpty()) {
//                    memberMapper.deleteByMemberOid(memberOid);
//                }
//            }
        }
    }
}
