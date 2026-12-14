package com.healingsam.angeljournal.user.auth.service;

import com.healingsam.angeljournal.common.Constant;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.DataUtils;
import com.healingsam.angeljournal.owner.adminsettings.mapper.OwnerMapper;
import com.healingsam.angeljournal.user.exception.TokenException;
import com.healingsam.angeljournal.user.medicine.service.MedicineService;
import com.healingsam.angeljournal.user.symptom.service.SymptomService;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.spec.InvalidKeySpecException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.healingsam.angeljournal.common.config.RestTemplateService;
import com.healingsam.angeljournal.common.utils.AesUtils;
import com.healingsam.angeljournal.common.utils.HttpUtils;
import com.healingsam.angeljournal.common.utils.PBKDF2Util;
import com.healingsam.angeljournal.common.utils.tenant.CustomRoutingDataSource;
import com.healingsam.angeljournal.user.auth.dto.req.FindIdAsEmailReq;
import com.healingsam.angeljournal.user.auth.dto.req.FindIdAsPhoneReq;
import com.healingsam.angeljournal.user.auth.dto.req.FindPwAsEmailReq;
import com.healingsam.angeljournal.user.auth.dto.req.FindPwAsPhoneReq;
import com.healingsam.angeljournal.user.auth.dto.req.OriginCheckReq;
import com.healingsam.angeljournal.user.auth.dto.req.PasswordModifyReq;
import com.healingsam.angeljournal.user.auth.dto.req.SignInReq;
import com.healingsam.angeljournal.user.auth.dto.req.SignUpReq;
import com.healingsam.angeljournal.user.auth.dto.res.FindIdRes;
import com.healingsam.angeljournal.user.auth.dto.res.FindPwRes;
import com.healingsam.angeljournal.user.auth.dto.res.G5MemberVerifyRes;
import com.healingsam.angeljournal.user.auth.dto.res.ReissueRes;
import com.healingsam.angeljournal.user.auth.dto.res.SignInRes;
import com.healingsam.angeljournal.user.auth.enums.TokenType;
import com.healingsam.angeljournal.user.auth.mapper.AuthMapper;
import com.healingsam.angeljournal.user.authentication.security.TokenProvider;
import com.healingsam.angeljournal.user.bang1004.mapper.Bang1004Mapper;
import com.healingsam.angeljournal.user.bizno.service.BiznoService;
import com.healingsam.angeljournal.user.commcode.mapper.CommcodeMapper;
import com.healingsam.angeljournal.user.domain.Commcode;
import com.healingsam.angeljournal.user.domain.Member;
import com.healingsam.angeljournal.user.domain.MemberSchool;
import com.healingsam.angeljournal.user.domain.bang1004.G5Member;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.login.log.dto.res.IpApiRes;
import com.healingsam.angeljournal.user.login.log.mapper.LoginLogMapper;
import com.healingsam.angeljournal.user.member.mapper.MemberMapper;
import com.healingsam.angeljournal.user.member.school.mapper.MemberSchoolMapper;
import com.healingsam.angeljournal.user.school.dto.res.SchoolInfoRes;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final SchoolMapper schoolMapper;
    private final BiznoService biznoService;
    private final MemberSchoolMapper memberSchoolMapper;
    private final MemberMapper memberMapper;
    private final SymptomService symptomService;
    private final MedicineService medicineService;
    private final OwnerMapper ownerMapper;
    @Value("${ip.api.host}")
    private String ipApiHost;

    private final AuthMapper authMapper;
    private final Bang1004Mapper bang1004Mapper;
    private final TokenProvider tokenProvider;
    private final CommcodeMapper commcodeMapper;
    private final LoginLogMapper loginLogMapper;
    private final RestTemplateService restTemplateService;
    private final RedisTokenService redisTokenService;

    // 천사방 계정 인증
    public G5MemberVerifyRes checkBang1004Member(String id, String pw, Integer oid) {

        log.info("천사방 계정 인증 시작 - id: {}, pw: {}", id, pw);

        // 천사방 데이터소스 연결
        CustomRoutingDataSource.setTenant();

        G5Member member = bang1004Mapper.selectByMemberId(id, oid)
            .orElseThrow(() -> new CommonException(ExceptionCode.BANG_1004_MEMBER_ID_NOT_FOUND));

        if (member.getMbLeaveDate() != null && !member.getMbLeaveDate().isEmpty()) {
            throw new CommonException(ExceptionCode.AUTH_1004_BANG_CLOSED_ACCOUNT);
        }

        if (member.getMbLevel() < 37) {
            throw new CommonException(ExceptionCode.BANG_1004_MEMBER_INVALID_LEVEL);
        }

        CustomRoutingDataSource.clear();

        Optional<Member> ilgMember = authMapper.selectIlgMember(member.getMbNo());
        if (ilgMember.isPresent()) {
            Member ilgMemberEntity = ilgMember.get();
            if (ilgMemberEntity.getIntegrateYn().equals("Y") && ilgMemberEntity.getDbsts()
                .equals("A")) {
                log.error("천사방 계정 인증 실패 - 이미 연동된 계정, id: {},", id);
                throw new CommonException(ExceptionCode.AUTH_MEMBER_ALREADY_EXISTS);
            }
        }

        G5MemberVerifyRes response = new G5MemberVerifyRes();

        try {
            boolean isMatch = checkPassword(pw, member.getMbPassword());

            if (isMatch) {
                response.setBang1004MemberOid(member.getMbNo());
                response.setMemberId(id);
            } else {
                log.error("천사방 계정 비밀번호 오류 - id: {}", id);
                throw new CommonException(ExceptionCode.BANG_1004_MEMBER_PW_INVALID);
            }
        } catch (NoSuchAlgorithmException | InvalidKeySpecException e) {
            log.error("천사방 계정 인증 오류 발생 - id: {}", id);
            throw new CommonException(ExceptionCode.BANG_1004_MEMBER_CHECK_ERROR);
        }

        return response;
    }

    // 비밀번호 체크
    private boolean checkPassword(String pw, String hash)
        throws NoSuchAlgorithmException, InvalidKeySpecException {

        // PASSWORD() 인코드
        //String encode = bang1004Mapper.password(pw);

        //BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        //String pwd = encoder.encode(pw);

        return PBKDF2Util.validatePassword(pw, hash);
    }

    public boolean findByMemberDuplication(String memberId) {
        log.info("로그인 ID 중복 조회. member_id = {}", memberId);

        return authMapper.selectByLoginId(memberId).isPresent();
    }

    public FindIdRes findIdAsPhone(FindIdAsPhoneReq request) {
        log.info("휴대전화로로 아이디 찾기. - name: {}, phone: {}, phone code: {}", request.getName(),
            request.getPhoneNumber(), request.getPhoneCode());

        CustomRoutingDataSource.setTenant();

        Optional<G5Member> member = authMapper.selectMemberByNameAndPhoneNumber(request.getName(),
            request.getPhoneNumber());

        if (member.isEmpty()) {
            log.error("휴대전화로 아이디 찾기 실패, 일치 정보 없음 - name: {}, phone: {}", request.getName(),
                request.getPhoneNumber());
            throw new CommonException(ExceptionCode.MEMBER_FOUND_PW_FAILED);

        }

        return FindIdRes.builder().id(member.get().getMbId()).build();
    }

    public FindPwRes findPwAsPhone(FindPwAsPhoneReq request) {
        log.info("휴대전화로 비밀번호 찾기 - id: {}, name: {}, email: {}, emailCode: {}", request.getId(),
            request.getName(), request.getPhoneNumber(), request.getPhoneCode());

        CustomRoutingDataSource.setTenant();

        G5Member member = authMapper.selectMemberByIdAndNameAndPhoneNumber(request.getId(),
                request.getName(), request.getPhoneNumber())
            .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_FOUND_PW_FAILED));

        // 임시 토큰 발행
        Map<String, Object> claims = new HashMap<>();
        claims.put("hash", member.getMbPassword());
        claims.put("oid", member.getMbNo());
        claims.put("phoneNumber", member.getMbHp());
        claims.put("name", request.getName());

        String token = tokenProvider.generateTmpToken(claims, 60 * 10);

        return FindPwRes.builder().token(token).build();
    }

    public FindIdRes findIdAsEmail(FindIdAsEmailReq request) {
        log.info("이메일 주소로 아이디 찾기. - name: {}, email: {}, emailCode: {}", request.getName(),
            request.getEmail(), request.getEmailCode());

        CustomRoutingDataSource.setTenant();

        G5Member member = authMapper.selectMemberByNameAndEmail(request.getName(),
                request.getEmail())
            .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_FOUND_ID_FAILED));

        return FindIdRes.builder().id(member.getMbId()).build();
    }

    public FindPwRes findPwAsEmail(FindPwAsEmailReq request) {
        log.info("이메일 주소로 비밀번호 찾기 - id: {}, name: {}, email: {}, emailCode: {}", request.getId(),
            request.getName(), request.getEmail(), request.getEmailCode());

        CustomRoutingDataSource.setTenant();

        G5Member member = authMapper.selectMemberByIdAndNameAndEmail(request.getId(),
                request.getName(), request.getEmail())
            .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_FOUND_ID_FAILED));

        // 임시 토큰 발행
        Map<String, Object> claims = new HashMap<>();
        claims.put("hash", member.getMbPassword());
        claims.put("oid", member.getMbNo());
        claims.put("email", member.getMbEmail());
        claims.put("name", request.getName());

        String token = tokenProvider.generateTmpToken(claims, 60 * 10);

        return FindPwRes.builder().token(token).build();
    }

    public void modifyPassword(PasswordModifyReq request) {
        log.info("비밀번호 변경 - new password: {}", request.getPassword());
        log.info("비밀번호 변경 - token: {}", request.getToken());

        CustomRoutingDataSource.setTenant();

        // 토큰 검증
        tokenProvider.validateToken(request.getToken(), null);

        Map<String, Object> claims = tokenProvider.getClaimsFromToken(request.getToken(), null);

        int oid = (int) claims.get("oid");
        String hash = (String) claims.get("hash");

        Optional<G5Member> foundMember = authMapper.selectG5MemberByOid(oid);
        if (foundMember.isEmpty()) {
            log.error("비밀번호 변경 실패 -> 토큰 내 oid 유저 조회 실패, oid: {}", oid);
            throw new CommonException(ExceptionCode.AUTH_PASSWORD_UPDATE_FAILED);
        }

        G5Member member = foundMember.get();

        // 기존 비번과 토큰 내 hash 일치 여부 확인
        if (!member.getMbPassword().equals(hash)) {
            log.error("비밀번호 변경 실패 -> 토큰 내 정보 불일치, token: {}", request.getToken());
            throw new CommonException(ExceptionCode.AUTH_PASSWORD_UPDATE_FAILED);
        }

        try {
            // 비밀번호 인코딩
            String newPasswordHash = PBKDF2Util.createHash(request.getPassword());

            authMapper.updatePassword(oid, newPasswordHash);
        } catch (NoSuchAlgorithmException | InvalidKeySpecException e) {
            e.printStackTrace();
            log.error("비밀번호 변경 실패 - 인코딩 중 오류 발생");
            throw new CommonException(ExceptionCode.AUTH_PASSWORD_UPDATE_FAILED);
        }
    }

    // 사용자 등록
    @Transactional
    public void addMember(SignUpReq request, G5Member g5Member) {
        log.info("사용자 등록 - 천사방 유저 oid: {}", request.getBang1004MemberOid());

        // 이미 등록된 계정인지 조회
        Optional<Member> foundMember = authMapper.selectByBang1004OMemberOid(
            request.getBang1004MemberOid());
        if (foundMember.isPresent()) {
            Member ilgMemberEntity = foundMember.get();
            if (ilgMemberEntity.getIntegrateYn().equals("Y") && ilgMemberEntity.getDbsts()
                .equals("A")) {
                log.error("사용자 등록 실패, 이미 연동(등록)된 계정 - {}", request.getBang1004MemberOid());
                throw new CommonException(ExceptionCode.AUTH_MEMBER_ALREADY_EXISTS);
            }
        }

        // 학교 - 유저 연결
        MemberSchool memberSchool = new MemberSchool();

        // 해당 학교에 등록된 유저 조회
        List<MemberSchool> memberList = memberSchoolMapper.selectBySchool(
            request.getSchoolOid());

        Member member = memberMapper.selectByLoginId("new_" + g5Member.getMbId())
            .orElse(new Member());

        member.setDbsts("A");

        member.setAdminYn("N"); // admin 계정 제외 모두 비관리자

        member.setIntegrateYn("Y"); // 최신 계정(천사방 연동) 표시

        if (memberList.isEmpty()) {
            // 특정 학교에 처음 가입하는 경우, 기존 천사일지 계정을 한번더 체크
            // 요청 시 ilg1004Id, ilg1004Pw가 있으면 한번더 체크
            // (요청에 따라 삭제 됨)
//            if (request.getIlg1004Id() != null && !request.getIlg1004Id().isEmpty()
//                && request.getIlg1004Pw() != null && !request.getIlg1004Pw().isEmpty()) {
//
//                boolean isValid = checkOriginAccount(
//                    OriginCheckReq.builder().id(request.getIlg1004Id())
//                        .password(request.getIlg1004Pw()).schoolOid(request.getSchoolOid())
//                        .build());
//
//                if (!isValid) {
//                    // E120014
//                    throw new CommonException(ExceptionCode.AUTH_ORIGIN_ACCOUNT_REQUEST);
//                }
//            }

            // 등록된 계정이 없으면 정
            memberSchool.setApprovedYn(YN.Y);
            memberSchool.setAdminYn(YN.Y);
        } else {
            // 아니면 부
//            member.setAdminYn("N");
//            member.setApprovedYn("N"); // 추후 승인 필요
            memberSchool.setApprovedYn(YN.N);
            memberSchool.setAdminYn(YN.N);
        }

        member.setMemberId("new_" + g5Member.getMbId()); // 연동 계정은 prefix new_ 추가
        member.setMemberPass(g5Member.getMbPassword());
        member.setMemberName(g5Member.getMbName());
        member.setSchoolOid(request.getSchoolOid());
        member.setAuthLevel("M");
        member.setZip(request.getZip());
        member.setAddr1(request.getAddr1());
        member.setAddr2(request.getAddr2());
        member.setEmail(g5Member.getMbEmail());
        member.setTel(g5Member.getMbHp());
        member.setMemberPassEnc(g5Member.getMbPassword());
        member.setBang1004MemberOid(g5Member.getMbNo());
//        member.setRoomTel(request.getRoomTel());
        member.setPrivacyAgreeYn(
            request.getPrivacyAgreeYn() == null ? YN.Y : request.getPrivacyAgreeYn());

        if (member.getOid() != null) {
            // 사용해제(dbsts = 'A') 했던 유저는 업데이트
            memberMapper.updateAll(member);
        } else {
            authMapper.insertMember(member);
        }

        memberSchool.setSchoolOid(member.getSchoolOid());
        memberSchool.setMemberOid(member.getOid());
        memberSchool.setSchoolSub(String.join(",", request.getSchoolSubList()));
        memberSchool.setRoomTel(request.getRoomTel());
        memberSchool.setZip(request.getZip());
        memberSchool.setAddr1(request.getAddr1());
        memberSchool.setAddr2(request.getAddr2());

        authMapper.insertMemberSchool(memberSchool);

        // 기본 의약품, 병명 추가
        symptomService.saveBaseSymptom(member.getSchoolOid());
        medicineService.saveBaseMedicineForRegistration(member.getSchoolOid(), member.getOid());
    }

    // 기존 천사일지 계정 확인 여부 체크
    public boolean checkOriginRequire(int schoolOid) {

        schoolMapper.selectByOid(schoolOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        boolean existsSchoolAdmin = memberSchoolMapper.existsSchoolAdmin(schoolOid);
        boolean existsOriginSchoolUser = memberSchoolMapper.existsOriginSchoolUser(schoolOid);

        if (existsSchoolAdmin) {
            return false;
        }

        return existsOriginSchoolUser;
    }

    // 기존 천사일지 계정 확인
    public boolean checkOriginAccount(OriginCheckReq request) {

        /* 암호화 모듈 시작  */
        String rtnSHA = "";
        String str = request.getPassword();
        String mem_pass_enc = "";

        MessageDigest sh = null;
        try {
            sh = MessageDigest.getInstance("SHA-256");
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException(e);
        }

        sh.update(str.getBytes());
        byte byteData[] = sh.digest();
        StringBuffer sb = new StringBuffer();

        for (int i = 0; i < byteData.length; i++) {
            sb.append(Integer.toString((byteData[i] & 0xff) + 0x100, 16).substring(1));
        }

        rtnSHA = sb.toString();
        mem_pass_enc = rtnSHA;

        return authMapper.checkOriginAuth(request.getId(), mem_pass_enc, request.getSchoolOid());
    }

    public Optional<G5Member> getG5Member(int oid) {
        CustomRoutingDataSource.setTenant();

        // 천사방 유저 조회
        return authMapper.selectG5MemberByOid(oid);
    }

    // 로그인
    public SignInRes login(SignInReq request, HttpServletRequest servletRequest) {

        //log.info("로그인 처리 시작 - id: {}, pw: {}", request.getId(), request.getPassword());

        // 마스터 암호 여부
        // 나중에 보완 필요
        boolean isMaster = false;
        try {
            isMaster = ownerMapper.checkMasterPass(request.getPassword());
        } catch (Exception e) {
            log.error("마스터 비번 매치 중 오류 발생");
            e.printStackTrace();
            throw new CommonException(ExceptionCode.AUTH_SIGN_IN_ERROR,
                HttpStatus.INTERNAL_SERVER_ERROR);
        }

        CustomRoutingDataSource.setTenant();

        // 천사방 로그인
        G5Member g5Member = authMapper.selectByLoginId(request.getId())
            .orElseThrow(() -> new CommonException(ExceptionCode.BANG_1004_MEMBER_ID_NOT_FOUND));

        CustomRoutingDataSource.clear();

        if (!isMaster) {
            setLoginStatic(request.getId(), g5Member);

            // 비밀번호 확인
            try {
                boolean isValid = checkPassword(request.getPassword(), g5Member.getMbPassword());

                if (!isValid) {
                    log.error("로그인 실패, 비밀번호 불일치 - id: {}", request.getId());
                    setLoginLog(request.getId(), "-1", servletRequest);
                    throw new CommonException(ExceptionCode.AUTH_SIGN_IN_PW_NOT_CORRECT);
                }
            } catch (NoSuchAlgorithmException | InvalidKeySpecException e) {
                log.error("로그인 실패, 비밀번호 매치 중 오류 발생 - id: {}", request.getId());
                setLoginLog(request.getId(), "-1", servletRequest);
                throw new CommonException(ExceptionCode.AUTH_SIGN_IN_ERROR,
                    HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }

        SignInRes response = authMapper.login(g5Member.getMbNo())
            .orElseThrow(() -> new CommonException(ExceptionCode.AUTH_REQUIRE_INTEGRATE));

        for (SchoolInfoRes sch : response.getSchoolList()) {
            if (!sch.getType().equals("A")) {
                sch.setSchoolSub(sch.getType()); // 단설이면 school_sub 에도 기입
            }
        }

        // 내 소속 학교 구분 정리
        for (SchoolInfoRes info : response.getSchoolList()) {
            List<String> list = new ArrayList<>(Arrays.asList(info.getSchoolSubList().split(",")));
            DataUtils.sortByOrder(list, Constant.SCHOOL_SUB_ORDER);
            info.setMySchoolSubList(list);
        }

        Member member = authMapper.selectMemberByOid(response.getOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_NOT_FOUND_ID));

        // 정보 갱신
        if (!isMaster) {
            authMapper.updateMemberByLogin(member.getOid(), g5Member.getMbLevel(),
                request.getLogYn());

            // 권한정보 업데이트
            if (memberSchoolMapper.hasAdmin(member.getOid())) {
                authMapper.updateMemberAuthLevel(member.getOid(), "A");
            } else {
                authMapper.updateMemberAuthLevel(member.getOid(), "M");
            }
        }

        // 토큰 발행
        String accessToken = generateToken(TokenType.ACCESS, g5Member, member, response, isMaster);
        String refreshToken = generateToken(TokenType.REFRESH, g5Member, member, response,
            isMaster);

        // Redis에 Refresh Token 저장
        String userId = String.valueOf(member.getOid());
        redisTokenService.saveRefreshToken(userId, refreshToken, REFRESH_TOKEN_EXPIRATION_TIME);

        response.setAccessToken(accessToken);
        response.setRefreshToken(refreshToken);
        // 로그인 응답에 access token claims 를 함께 내려준다.
//        response.setClaim(resolveAccessTokenClaims(accessToken, member.getOid()));

        if (!isMaster && request.getLogYn() == YN.Y) {
            setLoginLog(request.getId(), "1", servletRequest);
        }

        response.setEncodedId(encodeText(request.getId()));
        response.setEncodedPw(encodeText(request.getPassword()));

        return response;
    }

    // 로그인 관련 로그
    private void setLoginLog(String id, String state, HttpServletRequest servletRequest) {

        String addr = HttpUtils.getClientIpAddress(servletRequest);

        Commcode country = null;
        Commcode region = null;

        try {
            ResponseEntity<IpApiRes> ipInfo =
                restTemplateService.get(ipApiHost + addr, null, IpApiRes.class);

            if (ipInfo != null && ipInfo.getBody() != null) {
                if (ipInfo.getBody().getCountryCode() != null) {
                    country = commcodeMapper
                        .selectByCategoryAndCode("COUNTRY", ipInfo.getBody().getCountryCode())
                        .orElse(null);
                }

                if (ipInfo.getBody().getRegion() != null) {
                    region = commcodeMapper
                        .selectByCategoryAndCode("REGION", ipInfo.getBody().getRegion())
                        .orElse(null);
                }
            }

        } catch (Exception e) {
            log.warn("IP 정보 조회 실패. 국가/지역 없이 저장", e);
        }

        try {
            String browserCode =
                HttpUtils.getBrowserName(servletRequest.getHeader("User-Agent"));

            Commcode browser = commcodeMapper
                .selectCategoryAndCodeValue("BROWSER", browserCode)
                .orElse(null);

            authMapper.insertLoginLog(
                id,
                addr,
                servletRequest.getMethod(),
                state,
                country == null ? null : country.getIdx(),
                browser == null ? null : browser.getIdx(),
                region == null ? null : region.getIdx()
            );

        } catch (Exception e) {
            log.warn("로그인 로그 DB 저장 실패", e);
        }
    }

    // 로그인 관련 통계 업데이트
    public void setLoginStatic(String id, G5Member g5Member) {
        authMapper.upsertLoginStat(id, g5Member);
        if (!authMapper.hasLoginToday(id)) {
            authMapper.upsertLoginStatMem(id, g5Member);
        }
    }

    private final long ACCESS_TOKEN_EXPIRATION_TIME = 1000 * 60 * 60 * 24 * 7; // 7일
    private final long REFRESH_TOKEN_EXPIRATION_TIME = 1000 * 60 * 60 * 24 * 365; // 1년

    /**
     * 발급된 access token 에서 claims 맵을 추출한다.
     */
    private Map<String, Object> resolveAccessTokenClaims(String accessToken, Integer memberOid) {
        try {
            return tokenProvider.getClaimsFromToken(accessToken, TokenType.ACCESS);
        } catch (Exception e) {
            log.warn("access token claims 추출 실패. memberOid={}", memberOid, e);
            return null;
        }
    }

    // 토큰 생성
    public String generateToken(TokenType type, G5Member bangMember, Member ilgMember,
        SignInRes signInRes, boolean isMaster) {

        log.info("토큰 생성 시작 - 토큰 종류 : {}", type.getKor());

        return tokenProvider.generateToken(ilgMember, bangMember, signInRes,
            type == TokenType.ACCESS ? ACCESS_TOKEN_EXPIRATION_TIME
                : REFRESH_TOKEN_EXPIRATION_TIME, isMaster);
    }

    // 토큰 재발급
    public ReissueRes reissue(HttpServletRequest request) {

        String refreshToken = request.getHeader("refresh-token");

        if (request.getCookies() != null) {
            for (Cookie cookie : request.getCookies()) {
                if (cookie.getName().equals("refreshToken")) {
                    refreshToken = cookie.getValue();
                }
            }
        }

        if (refreshToken == null || refreshToken.isEmpty()) {
            log.error("토큰 재발급 실패 - 요청 토큰 정보 없음");
            throw new TokenException(ExceptionCode.TOKEN_EMPTY, TokenType.REFRESH);
        }

//        if (!refreshToken.startsWith("Bearer ")) {
//            log.error("토큰 재발급 실패 - 토큰 헤더(Bearer xx) 정보 불일치");
//            throw new CommonException(ExceptionCode.TOKEN_REQUEST_INFO_ERROR, HttpStatus.FORBIDDEN);
//        }

//        refreshToken = refreshToken.substring(7);

        // 블랙리스트 확인
        if (redisTokenService.isRefreshTokenBlacklisted(refreshToken)) {
            log.error("토큰 재발급 실패 - 블랙리스트에 등록된 토큰");
            throw new TokenException(ExceptionCode.TOKEN_EXPIRED, TokenType.REFRESH);
        }

        boolean isValid = tokenProvider.validateToken(refreshToken, TokenType.REFRESH);
        if (!isValid) {
            log.error("토큰 재발급 실패 - 리프레시 토큰 만료");
            throw new TokenException(ExceptionCode.TOKEN_EXPIRED, TokenType.REFRESH);
        }

        // 토큰 클레임 추출
        Map<String, Object> claims = tokenProvider.getClaimsFromToken(refreshToken,
            TokenType.REFRESH);

        // Redis에서 Refresh Token 검증
        String userId = String.valueOf(claims.get("1004IlgUserOid"));
        boolean isTokenInRedis = redisTokenService.validateRefreshToken(userId, refreshToken);

        // Redis에 없으면 실패
        if (!isTokenInRedis) {
            log.error("토큰 재발급 실패 - Redis에 토큰이 없음");
            throw new TokenException(ExceptionCode.TOKEN_EXPIRED, TokenType.REFRESH);
        }

        // 천사일지 유저 조회
        Member member = authMapper.selectMemberByOid((int) claims.get("1004IlgUserOid"))
            .orElseThrow(() -> new CommonException(ExceptionCode.MEMBER_NOT_FOUND_ID));

        CustomRoutingDataSource.setTenant();

        // 천사방 유저 조회
        G5Member g5Member = authMapper.selectG5MemberByOid(member.getBang1004MemberOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.AUTH_1004_BANG_MEMBER_NOT_FOUND));

        CustomRoutingDataSource.clear();

        SignInRes signInRes = authMapper.login(g5Member.getMbNo())
            .orElseThrow(() -> new CommonException(ExceptionCode.AUTH_SIGN_IN_FAILED));

        for (SchoolInfoRes sch : signInRes.getSchoolList()) {
            if (!sch.getType().equals("A")) {
                sch.setSchoolSub(sch.getType()); // 단설이면 school_sub 에도 기입
            }
        }

        // 내 소속 학교 구분 정리
        for (SchoolInfoRes info : signInRes.getSchoolList()) {
            String schoolSubList = info.getSchoolSubList();

            if (schoolSubList == null || schoolSubList.isEmpty()) {
                info.setMySchoolSubList(List.of());
                continue;
            }

            List<String> list = new ArrayList<>(Arrays.asList(info.getSchoolSubList().split(",")));
            DataUtils.sortByOrder(list, Constant.SCHOOL_SUB_ORDER);
            info.setMySchoolSubList(list);
        }

        log.info("토큰 재발급 시작 - memberOid: {}, loginId: {}", member.getOid(), member.getMemberId());

        boolean isMaster =
            claims.get("masterYn") != null && (claims.get("masterYn").equals("Y"));

        // 토큰 발행
        String accessToken = generateToken(TokenType.ACCESS, g5Member, member, signInRes, isMaster);
        String newRefreshToken = generateToken(TokenType.REFRESH, g5Member, member, signInRes,
            isMaster);

        // 기존 Refresh Token을 블랙리스트에 추가
        redisTokenService.addRefreshTokenToBlacklist(refreshToken, REFRESH_TOKEN_EXPIRATION_TIME);

        // 새로운 Refresh Token을 Redis에 저장
        redisTokenService.saveRefreshToken(userId, newRefreshToken, REFRESH_TOKEN_EXPIRATION_TIME);

        return ReissueRes.builder()
            .accessToken(accessToken)
            .refreshToken(newRefreshToken)
//            .claim(resolveAccessTokenClaims(accessToken, member.getOid()))
            .build();
    }

    // 클라이언트용 암호화 key 조회
    @Transactional
    public String key() {

        String key = authMapper.getKey();

        if (key == null) {
            log.error("암호화용 key 데이터 없음");
            throw new CommonException("암호화 키가 존재하지 않습니다.", HttpStatus.NOT_FOUND);
        }

        return key;
    }

    // 텍스트 암호화
    public String encodeText(String text) {
        return AesUtils.encrypt(text);
    }

    // 텍스트 복호화
    public String decodeText(String text) {

        return AesUtils.decrypt(text);
    }

    /**
     * 로그아웃 처리
     *
     * @param accessToken Access Token
     */
    public void logout(String accessToken) {
        log.info("로그아웃 처리 시작");

        try {
            // Access Token에서 사용자 정보 추출
            Map<String, Object> claims = tokenProvider.getClaimsFromToken(accessToken,
                TokenType.ACCESS);
            String userId = String.valueOf(claims.get("1004IlgUserOid"));

            // Refresh Token 삭제
            redisTokenService.deleteRefreshToken(userId);

            // Access Token을 블랙리스트에 추가 (만료 시간까지 유지)
            redisTokenService.addAccessTokenToBlacklist(accessToken, ACCESS_TOKEN_EXPIRATION_TIME);

            log.info("로그아웃 처리 완료 - userId: {}", userId);
        } catch (Exception e) {
            log.error("로그아웃 처리 중 오류 발생", e);
            // 토큰 파싱 실패해도 Access Token은 블랙리스트에 추가
            redisTokenService.addAccessTokenToBlacklist(accessToken, ACCESS_TOKEN_EXPIRATION_TIME);
        }
    }
}
