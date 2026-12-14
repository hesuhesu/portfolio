package com.healingsam.angeljournal.user.member.service;

import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.common.enums.MenuInfo;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.AesUtils;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.owner.adminsettings.school.mapper.AdminSchoolManagementMapper;
import com.healingsam.angeljournal.user.admin.program.management.mapper.AdminProgramManagementMapper;
import com.healingsam.angeljournal.user.auth.enums.TokenType;
import com.healingsam.angeljournal.user.auth.mapper.AuthMapper;
import com.healingsam.angeljournal.user.auth.service.AuthService;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.authentication.security.TokenProvider;
import com.healingsam.angeljournal.user.bang1004.mapper.Bang1004Mapper;
import com.healingsam.angeljournal.user.domain.MainExcelOption;
import com.healingsam.angeljournal.user.domain.Member;
import com.healingsam.angeljournal.user.domain.MemberSchool;
import com.healingsam.angeljournal.user.domain.MemberSchoolWaiting;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.domain.bang1004.G5Member;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.medicine.service.MedicineService;
import com.healingsam.angeljournal.user.member.dto.req.MainExcelOptionModifyReq;
import com.healingsam.angeljournal.user.member.dto.req.MemberLoginLogReq;
import com.healingsam.angeljournal.user.member.dto.req.MemberPasswordResetReq;
import com.healingsam.angeljournal.user.member.dto.req.MemberSchoolModifyReq;
import com.healingsam.angeljournal.user.member.dto.req.MemberSchoolOutReq;
import com.healingsam.angeljournal.user.member.dto.req.MemberSchoolSaveReq;
import com.healingsam.angeljournal.user.member.dto.req.MemberSystemOutReq;
import com.healingsam.angeljournal.user.member.dto.res.MemberLoginLogRes;
import com.healingsam.angeljournal.user.member.dto.res.MemberModifyRes;
import com.healingsam.angeljournal.user.member.dto.res.MemberRes;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import com.healingsam.angeljournal.user.member.dto.res.MemberRes.SchoolInfo;
import com.healingsam.angeljournal.user.member.dto.res.MemberSchoolModifyRes;
import com.healingsam.angeljournal.user.member.dto.res.MemberSchoolSaveRes;
import com.healingsam.angeljournal.user.member.mapper.MemberMapper;
import com.healingsam.angeljournal.user.member.school.dto.res.BelongWithRes;
import com.healingsam.angeljournal.user.member.school.mapper.MemberSchoolMapper;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import com.healingsam.angeljournal.user.school.enums.SchoolType;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import com.healingsam.angeljournal.common.utils.PBKDF2Util;
import com.healingsam.angeljournal.common.utils.tenant.CustomRoutingDataSource;
import com.healingsam.angeljournal.user.member.dto.res.AuthorInfo;
import com.healingsam.angeljournal.user.symptom.service.SymptomService;
import jakarta.servlet.http.HttpServletRequest;
import java.security.NoSuchAlgorithmException;
import java.security.spec.InvalidKeySpecException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Arrays;
import java.util.Objects;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

@Service
@RequiredArgsConstructor
@Slf4j
public class MemberService {

    private final AuthMapper authMapper;
    private final MemberMapper memberMapper;
    private final SchoolMapper schoolMapper;
    private final MemberSchoolMapper memberSchoolMapper;
    private final ProxyMemberService proxyMemberService;
    private final AuthUtils authUtils;
    private final AdminSchoolManagementMapper adminSchoolManagementMapper;
    private final SymptomService symptomService;
    private final MedicineService medicineService;
    private final AdminProgramManagementMapper adminProgramManagementMapper;
    private final AuthService authService;
    private final Bang1004Mapper bang1004Mapper;
    private final TokenProvider tokenProvider;

    public Member findByOid(int oid) {
        return memberMapper.selectByOid(oid)
            .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_NOT_FOUND));
    }

    // 상세 정보
    public MemberRes findMember(int ilg1004MemberOid, G5Member bang1004Member,
        AuthenticationObject ao) {

        if (ao.getMember().getAdminYn().equals("N")
            && ao.getMember().getOid() != ilg1004MemberOid) {
            throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
        }

        memberMapper.selectByOid(ilg1004MemberOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_NOT_FOUND));

        MemberRes response = memberMapper.selectMemberDetail(ilg1004MemberOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_NOT_FOUND));

        response.setEmail(bang1004Member.getMbEmail());
        response.setMobilePhone(bang1004Member.getMbHp());
        response.setName(bang1004Member.getMbName());

        for (SchoolInfo si : response.getSchoolList()) {
            si.setSchoolSubList();

            // 해당 학교 (정) 권한 사용자 이름 조회
            if (si.getAdminWaitingYn() == YN.N) {
                List<String> adminList = memberSchoolMapper.selectSchoolAdminName(si.getOid());
                if (!adminList.isEmpty()) {
                    si.setAdminName(adminList);
                }
            }
        }

        // 본인 조회일 때만 access token claims 를 함께 내려준다.
//        if (ao.getMember().getOid() == ilg1004MemberOid) {
//            response.setClaim(resolveAccessTokenClaims(ilg1004MemberOid));
//        }

        return response;
    }

    /**
     * 현재 요청 Authorization 헤더의 access token 에서 claims 를 추출한다.
     */
    private Map<String, Object> resolveAccessTokenClaims(int memberOid) {
        ServletRequestAttributes attributes =
            (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();

        if (attributes == null) {
            log.warn("access token claims 추출 실패 - 요청 컨텍스트 없음. memberOid={}", memberOid);
            return null;
        }

        HttpServletRequest request = attributes.getRequest();
        String authHeader = request.getHeader("Authorization");

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            log.warn("access token claims 추출 실패 - Authorization 헤더 없음. memberOid={}", memberOid);
            return null;
        }

        String accessToken = authHeader.substring(7);

        try {
            return tokenProvider.getClaimsFromToken(accessToken, TokenType.ACCESS);
        } catch (Exception e) {
            log.warn("access token claims 추출 실패. memberOid={}", memberOid, e);
            return null;
        }
    }

    // 로그인 기록
    public List<MemberLoginLogRes> findMemberLoginLog(MemberLoginLogReq request,
        PaginationReq paginationReq, AuthenticationObject ao) {

        // 내 자신의 로그, 혹은 학교의 (정)이 (부)의 로그 확인 가능 - 관리자는 예외
        if (ao.getMember().getOid() != request.getMemberOid() && ao.getMember().getAdminYn()
            .equals("N")) {

            // 같은 학교 소속이면서, 내가 (정) 인 목록
            List<BelongWithRes> belongList = memberSchoolMapper.selectBelongWithList(
                    ao.getMember().getOid(), request.getMemberOid()).stream()
                .filter(e -> e.getCount() == 2).filter(
                    e -> memberSchoolMapper.isSchoolAdmin(e.getSchoolOid(),
                        ao.getMember().getOid())).toList();

            if (belongList.isEmpty()) {
                throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
            }
        }

        memberMapper.selectByOid(request.getMemberOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_NOT_FOUND));

        return memberMapper.selectMemberLoginLog(request, paginationReq);
    }

    // 내 정보 수정
    public MemberModifyRes modifyMember(Member member, G5Member g5Member) {

        member.setTel(g5Member.getMbHp());
        member.setEmail(g5Member.getMbEmail());
        member.setMemberName(g5Member.getMbName());
        member.setMemberPass(g5Member.getMbPassword());
        member.setMemberPassEnc(g5Member.getMbPassword());

        memberMapper.updateMember(member);

        return MemberModifyRes.builder().email(g5Member.getMbEmail()).name(g5Member.getMbName())
            .mobilePhone(g5Member.getMbHp()).build();
    }

    // 소속 학교 추가
    @Transactional
    public MemberSchoolSaveRes addMySchool(MemberSchoolSaveReq request, AuthenticationObject ao) {

        if (!Objects.equals(request.getMemberOid(), ao.getMember().getOid())) {
            throw new CommonException(ExceptionCode.INVALID_CONDITION);
        }

        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        if (memberSchoolMapper.hasSchoolAllCase(ao.getMember().getOid(), school.getOid())) {
            throw new CommonException(ExceptionCode.SCHOOL_WAITING_OR_BELONG);
        }

        // 학교 2개 이상 등록 못하도록 (삭제)
        // 하나가 있을 경우, 관리자 측 승인 대기로 이동 (2026-01-27)
        if (memberSchoolMapper.hasSchoolAllCase(ao.getMember().getOid(), null) && !ao.getMember()
            .getAdminYn().equals("Y")) {
//            throw new CommonException(ExceptionCode.MEMBER_SCHOOL_ADD_LIMIT);

            MemberSchoolWaiting msw = MemberSchoolWaiting.builder()
                .memberOid(ao.getMember().getOid()).schoolOid(request.getSchoolOid())
                .zip(request.getZip()).addr1(request.getAddr1()).addr2(request.getAddr2())
                .roomTel(request.getRoomTel()).build();

            if (request.getSchoolType() != SchoolType.A) {
                msw.setSchoolSub(request.getSchoolType().name());
            } else {
                if (request.getSchoolSubList().isEmpty()) {
                    throw new CommonException(ExceptionCode.SCHOOL_SUB_LIST_MISS);
                }

                for (SchoolSubType subType : request.getSchoolSubList()) {
                    if (!Arrays.stream(school.getSchoolSub().split(",")).toList()
                        .contains(subType.name())) {
                        throw new CommonException(ExceptionCode.SCHOOL_SUB_NOT_CONTAINS);
                    }
                }

                msw.setSchoolSub(
                    String.join(",", request.getSchoolSubList().stream().map(Enum::name).toList()));
            }

            if (adminSchoolManagementMapper.selectWaitingByMemberAndSchool(ao.getMember().getOid(),
                request.getSchoolOid()).isPresent()) {
                throw new CommonException(ExceptionCode.MEMBER_SCHOOL_ALREADY_WAITING_ADMIN);
            }

            adminSchoolManagementMapper.insertWaiting(msw);

            return MemberSchoolSaveRes.builder().schoolOid(msw.getSchoolOid()).approvedYn("N")
                .adminYn("N").zip(msw.getZip()).addr1(msw.getAddr1()).addr2(msw.getAddr2())
                .roomTel(msw.getRoomTel()).schoolType(request.getSchoolType())
                .schoolSubList(request.getSchoolSubList()).build();
        }

        int result = 0;

        MemberSchool memberSchool = request.toEntity();

        // 해당 학교에 관리자 존재 여부 확인
        if (memberSchoolMapper.existsAdmin(school.getOid(), request.getMemberOid())) {
            memberSchool.setApprovedYn(YN.N);
            memberSchool.setAdminYn(YN.N);
        } else {
            memberSchool.setApprovedYn(YN.Y);
            memberSchool.setAdminYn(YN.Y);
        }

        result = memberSchoolMapper.insertMemberSchool(memberSchool);

        if (result < 1) {
            throw new CommonException(ExceptionCode.MEMBER_SCHOOL_INSERT_ERROR);
        }

        // 기본 의약품, 병명 추가 (승인 대기 N인 경우 checkBelong이 false이므로 소속 검사 생략 경로 사용)
        symptomService.saveBaseSymptom(request.getSchoolOid());
        medicineService.saveBaseMedicineForRegistration(request.getSchoolOid(),
            ao.getMember().getOid());

        return MemberSchoolSaveRes.builder().schoolOid(memberSchool.getSchoolOid())
            .approvedYn(memberSchool.getApprovedYn().name())
            .adminYn(memberSchool.getAdminYn().name()).zip(memberSchool.getZip())
            .addr1(memberSchool.getAddr1()).addr2(memberSchool.getAddr2())
            .roomTel(memberSchool.getRoomTel()).schoolType(request.getSchoolType())
            .schoolSubList(request.getSchoolSubList()).build();
    }

    // 소속 학교 정보 변경
    @Transactional
    public MemberSchoolModifyRes modifyMySchool(MemberSchoolModifyReq request,
        AuthenticationObject ao) {

        if (!Objects.equals(request.getMemberOid(), ao.getMember().getOid())) {
            throw new CommonException(ExceptionCode.INVALID_CONDITION);
        }

        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        int result = 0;

        // 병설의 경우 학교급 선택 체크
        if (request.getSchoolType() == SchoolType.A) {
            if (request.getSchoolSubList().isEmpty()) {
                throw new CommonException(ExceptionCode.SCHOOL_SUB_LIST_MISS);
            }

            for (SchoolSubType subType : request.getSchoolSubList()) {
                if (!Arrays.stream(school.getSchoolSub().split(",")).toList()
                    .contains(subType.name())) {
                    throw new CommonException(ExceptionCode.SCHOOL_SUB_NOT_CONTAINS);
                }
            }
        }

        // 기존 학교 소속 삭제 후 생성
        if (request.getBeforeSchoolOid() != null) {

            // 내 학교 조회
            List<MemberSchool> approvedMySchoolList = memberSchoolMapper.selectByMember(
                ao.getMember().getOid());

            // 정 권한 소유 중인지 체크
            checkSchoolManager(
                approvedMySchoolList.stream()
                    .filter(e -> e.getSchoolOid() == request.getBeforeSchoolOid()).toList());

            // 관리자측 승인 대기 학교 조회 후 있으면 삭제
            adminSchoolManagementMapper.selectWaitingByMemberAndSchool(ao.getMember().getOid(),
                request.getBeforeSchoolOid()).ifPresent(
                adminWaitingSchool -> adminSchoolManagementMapper.deleteWaitingByOid(
                    adminWaitingSchool.getOid()));

            // 일반 대기 학교 목록에서도 삭제 (더블체크)
            memberSchoolMapper.deleteByMemberAndSchool(ao.getMember().getOid(),
                request.getBeforeSchoolOid());

            // 학교 추가
            addMySchool(MemberSchoolSaveReq.builder().memberOid(ao.getMember().getOid())
                .schoolOid(request.getSchoolOid()).schoolSubList(request.getSchoolSubList())
                .zip(request.getZip()).addr1(request.getAddr1()).addr2(request.getAddr2())
                .roomTel(request.getRoomTel()).schoolType(request.getSchoolType()).build(), ao);
        } else {

            MemberSchool memberSchool = memberSchoolMapper.selectByMemberAndSchool(
                    ao.getMember().getOid(), request.getSchoolOid(), null)
                .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_SCHOOL_NOT_FOUND));

            memberSchool.setSchoolSub(
                String.join(",", request.getSchoolSubList().stream().map(Enum::name).toList()));
            memberSchool.setAddr1(request.getAddr1());
            memberSchool.setAddr2(request.getAddr2());
            memberSchool.setRoomTel(request.getRoomTel());

            memberSchoolMapper.updateByMemberAndSchool(memberSchool);

            // 기본 의약품, 병명 추가 (승인 대기 소속은 checkBelong 실패하므로 소속 검사 생략 경로)
            symptomService.saveBaseSymptom(request.getSchoolOid());
            medicineService.saveBaseMedicineForRegistration(request.getSchoolOid(),
                ao.getMember().getOid());
        }

        return MemberSchoolModifyRes.builder().schoolOid(request.getSchoolOid())
            .addr1(request.getAddr1()).addr2(request.getAddr2()).zip(request.getZip())
            .schoolType(request.getSchoolType()).schoolSubList(request.getSchoolSubList())
            .roomTel(request.getRoomTel()).build();
    }

    // 지정된 학교 목록을 모두 확인하면서, 소속 인원(대기자 포함)이 2명 이상(이고, 정 권한이면 권한 양도 요구
    @Transactional
    public void checkSchoolManager(List<MemberSchool> schoolList) {
        if (!schoolList.isEmpty()) {
            for (MemberSchool ms : schoolList) {
                if (ms.getAdminYn() == YN.Y) {
                    if (memberSchoolMapper.selectBySchool(ms.getSchoolOid()).size() > 1) {
                        School sch = schoolMapper.selectByOid(ms.getSchoolOid())
                            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));
                        throw new CommonException(sch.getSchoolName() + "의 "
                            + ExceptionCode.MEMBER_SCHOOL_HAS_ADMIN_OR_WAITING.getMessage(),
                            HttpStatus.BAD_REQUEST);
                    }
                }
            }
        }
    }

    private static String sanitizeForAdminMemoParens(String raw) {
        if (raw == null) {
            return "";
        }
        return raw.replace('(', '（').replace(')', '）').trim();
    }

    // 천사일지 사용 해지
    @Transactional
    public void outSystem(MemberSystemOutReq request, AuthenticationObject ao) {

        if (!Objects.equals(request.getMemberOid(), ao.getMember().getOid())) {
            throw new CommonException(ExceptionCode.INVALID_CONDITION);
        }

        MemberRes member = memberMapper.selectMemberDetail(request.getMemberOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_NOT_FOUND));

        // 승인 된 내 학교 조회
        List<MemberSchool> approvedMySchoolList = memberSchoolMapper.selectByMember(member.getOid())
            .stream().filter(e -> e.getApprovedYn() == YN.Y).toList();

        checkSchoolManager(approvedMySchoolList);

        // 소속 학교 학제
        memberSchoolMapper.deleteByMemberOid(member.getOid());

        // 관리자측 대기 목록도 삭제
        adminSchoolManagementMapper.deleteWaitingByMemberOid(member.getOid());

        // 피드백 저장
        memberMapper.insertQuitFeedback(member.getBang1004MemberOid(), request.getFeedback());

        // 관리자 메모: 사용해지(해지일자, 해지사유)
        String quitDt = LocalDateTime.now()
            .format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
        String fb = sanitizeForAdminMemoParens(request.getFeedback());
        if (fb.isEmpty()) {
            fb = "—";
        }
        String quitMemoLine = String.format("사용해지(%s, %s)", quitDt, fb);
        String existing = Optional.ofNullable(member.getAdminMemo()).orElse("").trim();
        String newMemo = existing.isEmpty() ? quitMemoLine : existing + "\n" + quitMemoLine;
        memberMapper.updateAdminMemo(member.getOid(), newMemo);

        // member 비활성화
        memberMapper.updateMemberState(request.getMemberOid(), "D");

        // 환경설정 정보 삭제
        adminProgramManagementMapper.deleteByMemberOid(ao.getMember().getOid());
    }

    // 학교 소속 삭제
    public void outSchool(MemberSchoolOutReq request,
        @AuthenticationPrincipal AuthenticationObject ao) {

        if (!Objects.equals(request.getMemberOid(), ao.getMember().getOid())) {
            throw new CommonException(ExceptionCode.INVALID_CONDITION);
        }

        // 해당 학교 모든 소속 정보
        List<MemberSchool> list = memberSchoolMapper.selectBySchool(request.getSchoolOid());

        // 관리자 측 승인 대기 정보
        MemberSchoolWaiting adminWaitingSchool = adminSchoolManagementMapper.selectWaitingByMemberAndSchool(
            ao.getMember().getOid(), request.getSchoolOid()).orElse(null);

        if (list.isEmpty() && adminWaitingSchool == null) {
            throw new CommonException(ExceptionCode.SCHOOL_MEMBER_NOT_BELONG);
        }

        if (adminWaitingSchool == null) {
            // 소속 인원이 2명 이상이면, 정 권한 여부 체크
            if (list.size() > 1) {
                MemberSchool my = Optional.of(
                        list.stream().filter(e -> e.getMemberOid() == ao.getMember().getOid()).toList()
                            .getFirst())
                    .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_MEMBER_NOT_BELONG));

                // 자신이 정 권한이면, 삭제 불가
                if (my.getAdminYn() == YN.Y && my.getApprovedYn() == YN.Y) {
                    throw new CommonException(ExceptionCode.MEMBER_SCHOOL_HAS_ADMIN_OR_WAITING);
                }
            }

            int result = memberSchoolMapper.deleteByMemberAndSchool(request.getMemberOid(),
                request.getSchoolOid());

            if (result < 1) {
                throw new CommonException(ExceptionCode.MEMBER_SCHOOL_DELETE_ERROR,
                    HttpStatus.INTERNAL_SERVER_ERROR);
            }

            return;
        }

        adminSchoolManagementMapper.deleteWaitingByOid(adminWaitingSchool.getOid());
    }

// OWNER 전용 비밀번호 초기화

    /**
     * 천사방과 천사일지 DB에서 비밀번호를 초기화합니다.
     * <p>
     * 주의: 각 DB는 별도의 트랜잭션으로 처리됩니다. - 천사방 업데이트 실패: 천사일지 업데이트 미실행 - 천사방 성공 후 천사일지 실패: 수동 조정 필요
     */
    public void resetPasswordByOwner(MemberPasswordResetReq request) {
        log.info("OWNER 비밀번호 초기화 시작 - memberOid: {}", request.getMemberOid());

        // 1. 회원 조회
        Member member = memberMapper.selectByOid(request.getMemberOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_NOT_FOUND));

        try {
            // 2. 비밀번호 해싱
            String hashedPassword = PBKDF2Util.createHash(request.getNewPassword());

            // 3. 천사방 DB 업데이트 (ProxyMemberService를 통한 별도 트랜잭션)
            CustomRoutingDataSource.setTenant();
            proxyMemberService.updatePasswordInBang1004(member.getBang1004MemberOid(),
                hashedPassword);
            CustomRoutingDataSource.clear();

            // 4. 천사일지 DB 업데이트
            member.setMemberPassEnc(hashedPassword);
            member.setMemberName(AesUtils.decrypt(member.getMemberName()));
            member.setTel(AesUtils.decrypt(member.getTel()));
            int ilgResult = memberMapper.updateMember(member);

            if (ilgResult < 1) {
                log.error("천사일지 DB 비밀번호 업데이트 실패 (천사방 성공 후) - "
                        + "memberOid: {}, bang1004MemberOid: {} - 수동 조정 필요", request.getMemberOid(),
                    member.getBang1004MemberOid());
                throw new CommonException(ExceptionCode.AUTH_PASSWORD_UPDATE_FAILED);
            }

            log.info("OWNER 비밀번호 초기화 완료 - memberOid: {}", request.getMemberOid());
        } catch (NoSuchAlgorithmException | InvalidKeySpecException e) {
            log.error("비밀번호 해싱 실패 - memberOid: {}", request.getMemberOid(), e);
            throw new CommonException(ExceptionCode.AUTH_PASSWORD_UPDATE_FAILED);
        }
    }

    /**
     * 회원 관리자 메모 수정 (OWNER 전용)
     *
     * @param oid       회원 OID
     * @param adminMemo 관리자 메모 (NULL 허용)
     */
    public void modifyAdminMemo(Integer oid, String adminMemo) {
        // 회원 존재 여부 확인
        memberMapper.selectByOid(oid)
            .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_NOT_FOUND));

        // 관리자 메모 수정
        memberMapper.updateAdminMemo(oid, adminMemo);

        log.info("관리자 메모 수정 완료 - memberOid: {}, adminMemo: {}", oid,
            adminMemo != null ? "설정됨" : "NULL");
    }

    /**
     * 작성자 정보 조회 (OWNER/ADMIN 전용) 회원 정보, 소속 학교 정보를 포함하여 반환합니다.
     *
     * @param memberOid 회원 OID
     * @return 작성자 정보 (없을 경우 null)
     */
    public AuthorInfo findAuthorInfo(Integer memberOid) {
        if (memberOid == null) {
            return null;
        }

        // MemberRes 조회 후 AuthorInfo로 변환
        MemberRes memberRes = memberMapper.selectMemberDetail(memberOid).orElse(null);

        if (memberRes == null) {
            log.warn("작성자 정보 조회 실패 - memberOid: {}", memberOid);
            return null;
        }

        return AuthorInfo.from(memberRes);
    }

    /**
     * 작성자 정보 다건 조회 (목록 화면 N+1 방지). OID당 하나의 {@link AuthorInfo}를 반환합니다.
     */
    public Map<Integer, AuthorInfo> findAuthorInfoMap(Set<Integer> memberOids) {
        if (memberOids == null || memberOids.isEmpty()) {
            return Collections.emptyMap();
        }
        List<Integer> oids = new ArrayList<>(memberOids);
        List<MemberRes> members = memberMapper.selectMemberDetailsByOids(oids);
        Map<Integer, AuthorInfo> map = new HashMap<>();
        for (MemberRes mr : members) {
            if (mr != null && mr.getOid() != null) {
                map.putIfAbsent(mr.getOid(), AuthorInfo.from(mr));
            }
        }
        return map;
    }

    // 현재 사용중인 메뉴 정보 업데이트
    public void updateUsingMenu() {

        HttpServletRequest request = ((ServletRequestAttributes) Objects.requireNonNull(
            RequestContextHolder.getRequestAttributes())).getRequest();

        AuthenticationObject ao = authUtils.getPrincipalNullable();

        if (ao == null) {
            return;
        }

        if (ao.getMasterYn() == null || ao.getMasterYn().equals("Y")) {
            return;
        }

        String pathPath = request.getHeader("X-Page-Path");

        if (pathPath == null || pathPath.isEmpty()) {
            return;
        }

        MenuInfo menuInfo = findMenuByPath(pathPath);

        if (menuInfo == null) {
            return;
        }

        Member member = memberMapper.selectByOid(ao.getMember().getOid()).orElse(null);

        if (member != null) {
            if (member.getUsingMenu() != null && member.getUsingMenu().equals(menuInfo.name())) {
                return;
            }

            memberMapper.updateUsingMenu(ao.getMember().getOid(), menuInfo);
        }

    }

    public MenuInfo findMenuByPath(String path) {
        List<MenuInfo> info = Arrays.stream(MenuInfo.values())
            .filter(m -> path.contains(m.getPagePath())).toList();

        if (info.size() != 1) {
            return null;
        }

        return info.getFirst();
    }

    // 로그아웃 처리
    public void logout() {

        AuthenticationObject ao = authUtils.getPrincipal();

        Member member = memberMapper.selectByOid(ao.getMember().getOid()).orElse(null);

        if (member != null && member.getLoginsts().equals("Y")) {
            // 로그인 상태일 경우만, 로그아웃 기록 처리
            authMapper.updateLogoutState(ao.getMember().getOid());
        }

        log.info("로그아웃 처리 - memberOid: {}", ao.getMember().getOid());
    }

    // 로그인 관련 통계 업데이트
    public void setLoginStatic() {

        AuthenticationObject ao = authUtils.getPrincipal();

        CustomRoutingDataSource.setTenant();
        G5Member g5Member = bang1004Mapper.selectById(ao.getMember().getBang1004MemberOid())
            .orElse(null);
        CustomRoutingDataSource.clear();

        authMapper.upsertLoginStat(ao.getMember().getMemberId(), g5Member);

        if (!authMapper.hasLoginToday(ao.getMember().getMemberId())) {
            authMapper.upsertLoginStatMem(ao.getMember().getMemberId(), g5Member);
        }
    }

    // 메인페이지 엑셀 출력 옵션 조회
    public MainExcelOption findMainExcelOption() {

        AuthenticationObject ao = authUtils.getPrincipal();
        int memberOid = ao.getMember().getOid();

        Optional<MainExcelOption> mainExcelOption = memberMapper.selectMainExcelOption(
            memberOid);

        if (mainExcelOption.isPresent()) {
            return mainExcelOption.get();
        }

        memberMapper.insertMainExcelOption(memberOid);

        return memberMapper.selectMainExcelOption(
            memberOid).get();
    }

    public MainExcelOption updateMainExcelOption(MainExcelOptionModifyReq request) {

        MainExcelOption entity = findMainExcelOption();

        entity.setPersonnel(request.getPersonnel());
        entity.setEntryTimeYn(request.getEntryTimeYn());
        entity.setTreaterYn(request.getTreaterYn());
        entity.setWorkerYn(request.getWorkerYn());
        entity.setApprovalCount(request.getApprovalCount());
        entity.setApprovalFirst(request.getApprovalFirst());
        entity.setApprovalSecond(request.getApprovalSecond());
        entity.setApprovalThird(request.getApprovalThird());

        memberMapper.updateMainExcelOption(entity);

        return findMainExcelOption();
    }
}
