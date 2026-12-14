package com.hanahearing.user.service;

import com.hanahearing.common.MailSendManager;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.domain.Terms;
import com.hanahearing.domain.User;
import com.hanahearing.domain.UserFile;
import com.hanahearing.domain.UserTermsAgreement;
import com.hanahearing.domain.enums.UserStatus;
import com.hanahearing.exception.*;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.hqprocesshistory.service.HqProcessHistoryService;
import com.hanahearing.user.dto.*;
import com.hanahearing.user.mapper.TermsMapper;
import com.hanahearing.user.mapper.UserMapper;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.web.multipart.MultipartFile;

import static com.hanahearing.common.AuthCodeManager.*;
import static com.hanahearing.exception.handler.UserExceptionHandler.*;
import static com.hanahearing.filemanagement.manager.CommonFileManager.deleteFile;
import static com.hanahearing.filemanagement.manager.CommonFileManager.getFileUrl;
import static com.hanahearing.filemanagement.manager.CommonFileManager.saveFile;

@Slf4j
@Service
@AllArgsConstructor
public class UserService {

    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;
    private final MailSendManager mailSendManager;
    private final FranchiseMapper franchiseMapper;
    private final HqProcessHistoryService hqProcessHistoryService;
    private final TermsMapper termsMapper;

    // NOTE : response에 담아서 던지는 거로 수정 -> 보류, 유지보수 난이도 증가, SRP / OCP / restful 위반

    // 회원 가입
    @Transactional
    public int signUp(SignUpRequest request) {
        validateSignUpReq(request); /// 회원가입 req 객체 검사

        if(!verifyAuthUUIDInCache(request.getEmail(), request.getKey())) {
            throw new UserAuthenticationException(); // 인증 완료 여부 검사
        }

        if (userMapper.existsByLoginId(request.getLoginId())) {
            throw new DuplicateDataException("로그인 아이디가");
        }
        if (userMapper.existsByEmail(request.getEmail())) {
            throw new DuplicateDataException("이메일이");
        }

        // 가맹점주가 중복인 경우 아예 거절
        if(request.getRole().equals("2")){
            if(userMapper.findByFranchiseSTORECount(request.getFranchiseList().getFirst()) > 0){
                throw new DuplicateDataException("가맹점주가");
            }
        }

        String encodedPassword = passwordEncoder.encode(request.getPassword());

        User user = User.builder()
                .loginId(request.getLoginId())
                .password(encodedPassword)
                .name(request.getName())
                .mobilePhone(request.getMobilePhone())
                .email(request.getEmail())
                .registeredAt(LocalDate.now())
                .role(request.getRole())
                .updatedAt(LocalDate.now())
                .isDeleted(false)
                .status("P")
                .build();

        userMapper.insertUser(user); /// NOTE : 다른 insert 시에도 returning사용(postgresql에서 안정성 관련)

        for (int franchiseId : request.getFranchiseList()) {
            if (franchiseMapper.getFranchiseDetail(franchiseId) == null)
                throw new CommonException(ExceptionCode.NO_FRANCHISE_DATA);
            userMapper.insertUserFranchiseMapping(user.getUserId(), franchiseId);
        }

        // 약관 동의 처리 (서명 포함)
        if (request.getAgreedTermsWithSignature() != null && !request.getAgreedTermsWithSignature().isEmpty()) {
            // 전체 약관 조회
            List<Terms> allTerms = termsMapper.findAllTerms();

            for (SignupTermsAgreement termsAgreement : request.getAgreedTermsWithSignature()) {
                // 약관 정보 조회
                Terms terms = allTerms.stream()
                        .filter(t -> t.getTermsId().equals(termsAgreement.getTermsId()))
                        .findFirst()
                        .orElseThrow(() -> new CommonException(ExceptionCode.NOT_FOUND_ENTITY));

                UserTermsAgreement agreement = UserTermsAgreement.builder()
                    .userId(user.getUserId())
                    .termsId(termsAgreement.getTermsId())
                    .agreedAt(LocalDateTime.parse(termsAgreement.getAgreedAt()))
                    .sign(termsAgreement.getSignature())
                    .publicKey(termsAgreement.getPublicKey())
                    .agreementTextHash(termsAgreement.getAgreementTextHash())
                    .ip(termsAgreement.getIp())
                    .userAgent(termsAgreement.getUserAgent())
                    .termsVersion(terms.getVersion())
                    .build();
                userMapper.insertUserTermsAgreementWithSignature(agreement);
            }
        }

        return user.getUserId();
    }

    // ID 중복 확인
    @Transactional(readOnly = true)
    public boolean isUserIdAvailable(String loginId) {
        return !userMapper.existsByLoginId(loginId);
    }

    // email 중복 확인
    public boolean isEmailAvailable(String email) {
        return !userMapper.existsByEmail(email);
    }

    // 회원가입 시 이메일로 인증번호 전송
    public void checkEmailAuthCodeForJoin(String email) {

        if (!isEmailAvailable(email))
            throw new DuplicateDataException("이메일이 ");

        validateEmailForm(email);
        String authCode = generateRandomCode();
        saveAuthCodeInCache(email, authCode);

        mailSendManager.makeAuthCodeMail(email, authCode);
    }

    // 아이디나 비밀번호 찾기 시 이메일로 인증번호 전송
    @Transactional(readOnly = true)
    public void checkEmailAuthCodeForMissing(String email) {
        if(!userMapper.existsByEmail(email)) {
            throw new NoneDataException("해당하는 이메일이");
        }

        validateEmailForm(email);
        String authCode = generateRandomCode();
        saveAuthCodeInCache(email, authCode);

        mailSendManager.makeAuthCodeMail(email, authCode);
    }

    // 인증번호 검증
    @Transactional(readOnly = true)
    public String verifyEmailAuthCode(String email, String code) {
        if(!verifyAuthCodeInCache(email, code)) {
            throw new UserAuthenticationException();
        }

        User user = userMapper.findByEmail(email);

        String uuid = UUID.randomUUID().toString();
        saveAuthUUIDInCache(email, uuid);

        return uuid;
    }

    // 이메일로 아이디 검색
    @Transactional(readOnly = true)
    public String getLoginIdByEmail(String email) {
        if(!userMapper.existsByEmail(email)) {
            throw new NoneDataException("해당하는 이메일이");
        }

        User user = userMapper.findByEmail(email);

        return user.getLoginId();
    }

    // 새로운 패스워드로 변경
    @Transactional
    public void updateNewPassword(UpdatePasswordReq req) {
        if(!verifyAuthUUIDInCache(req.getEmail(), req.getKey())) {
            throw new UserAuthenticationException();
        }

        User user = userMapper.findUserByUpdatePasswordReq(req);

        user.setPassword(passwordEncoder.encode(req.getPassword()));
        userMapper.updatePassword(user);
    }

    private static final Map<String, String> PENDING_ACCOUNT_LIST_SORT = Map.ofEntries(
            Map.entry("name", ListSortUtils.text("u.name")),
            Map.entry("loginId", ListSortUtils.text("u.login_id")),
            Map.entry("mobilePhone", ListSortUtils.text("u.mobile_phone")),
            Map.entry("centerName", ListSortUtils.text("f.center_name")),
            Map.entry("registeredAt", "u.registered_at"),
            // 직급·계정상태 정렬 추가
            Map.entry("role", "u.role"),
            Map.entry("status", "u.status"));

    // 본부가 가입 승인 대기중인 가맹점주 조회
    @Transactional(readOnly = true)
    public FindPendingUserRes getPendingFranchiseOwnerApplicants(User user, FindAccountReq req) {
        validateUserStatus(user);
        validateUserOfHQRole(user);

        req.setRole("2");
//        req.setStatus("P");
        req.setOrderBy(ListSortUtils.resolveOrderBy(
                req.getSortBy(),
                req.getSortDir(),
                PENDING_ACCOUNT_LIST_SORT,
                "CASE u.status WHEN 'P' THEN 0 WHEN 'R' THEN 1 ELSE 2 END, u.registered_at DESC"));
        List<User> userList = userMapper.readPendingUser(req);
        int totalCount = userMapper.readPendingUserCount(req);

        return FindPendingUserRes.fromEntity(userList, totalCount);
    }

    // 가맹점주가 가입 승인 대기중인 가맹점 직원 조회
    @Transactional(readOnly = true)
    public FindPendingUserRes getPendingEmployeeApplicants(User user, FindAccountReq req) {
        validateUserStatus(user);
        validateUserOfStoreRole(user);

        req.setRole("3");
//        req.setStatus("P");
        req.setOrderBy(ListSortUtils.resolveOrderBy(
                req.getSortBy(),
                req.getSortDir(),
                PENDING_ACCOUNT_LIST_SORT,
                "CASE u.status WHEN 'P' THEN 0 WHEN 'R' THEN 1 ELSE 2 END, u.registered_at DESC"));
        List<User> userList = userMapper.readPendingUser(req);
        int totalCount = userMapper.readPendingUserCount(req);

        return FindPendingUserRes.fromEntity(userList, totalCount);
    }

    // 가입 승인
    @Transactional
    public void updateUserStatus(User user, UpdateUserStatusReq req) {
        validateUserStatusReq(user, req);
        userMapper.updateUserStatus(req);


        for (Integer targetUserId : req.getUserIdList()) {
            // 대상 유저의 franchiseId 조회 (mapper에 새 메서드 필요)
            Integer franchiseId = userMapper.findFranchiseIdByUserId(targetUserId);
            if (franchiseId == null) {
                throw new CommonException(ExceptionCode.MISSING_FRANCHISE_ID);
            }

            // 처리 내역 등록
            hqProcessHistoryService.toHqProcessHistory(
                franchiseId,
                "3",                  // 처리 코드
                user.getUserId(),     // 처리자 (현재 로그인 유저)
                null          // 대상 유저 ID
            );
        }
    }



    @Transactional
    public void updateUserFile(Long userId, MultipartFile file) {

        if (userMapper.selectUserById(userId) == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        if (file == null || file.isEmpty()) {
            throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
        }

        UserFile oldFile = userMapper.selectUserFilesByType(userId, "1");


        if(oldFile != null) {
            // 기존 프로필 파일 모두 삭제 (file_type = '1')
            userMapper.deleteUserFilesByType(userId, "1");

            deleteFile(
                oldFile.getFileKey(),
                oldFile.getFileOrgname(),
                oldFile.getFileUrl());
        }

    String key = UUID.randomUUID().toString();
    String fileUrl = getFileUrl("user", userId);
    saveFile(key, file, fileUrl);


    UserFile newFile = new UserFile(userId, key, fileUrl, file.getOriginalFilename(), "1");
		userMapper.createUserFile(newFile);
    }

    public UserFile downloadUserSignFile(Long userId) {

        UserFile signFile = userMapper.selectUserFilesByType(userId, "1");

        return signFile;
    }

    public void updateMyInfo(UpdateUserInfoReq req) {


        userMapper.updateMyInfo(req);

    }

    // 로그인 사용자 본인 비밀번호 변경 — 현재 비밀번호 일치 검증 후 BCrypt로 갱신
    @Transactional
    public void changeMyPassword(User principal, ChangeMyPasswordReq req) {
        validateLoginUserStatus(principal);

        User stored = userMapper.getUserInfo(principal.getUserId());
        if (stored == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        if (!passwordEncoder.matches(req.getCurrentPassword(), stored.getPassword())) {
            throw new InvalidPWException();
        }

        if (passwordEncoder.matches(req.getNewPassword(), stored.getPassword())) {
            throw new CommonException(ExceptionCode.INVALID_REQUEST, " 새 비밀번호는 기존과 달라야 합니다.");
        }

        validatePasswordPolicy(req.getNewPassword());

        stored.setPassword(passwordEncoder.encode(req.getNewPassword()));
        userMapper.updatePassword(stored);
    }

    public void validateUserInfo(String loginId, String email, String name) {
        int count = userMapper.validateUserInfo(loginId, email, name);
        if (count == 0) {
            throw new CommonException(ExceptionCode.INVALID_USER_INFO);
        }
    }

    /**
     * 서명에 사용할 사용자 ID 결정: 현재 사용자가 해당 가맹점의 대표계정(활성계정)이 아니면 대표계정 ID를 반환
     */
    public Long resolveSignUserIdForFranchise(User user, Long franchiseId) {
        if (franchiseId == null || user == null || user.getUserId() == null) {
            return user != null && user.getUserId() != null ? user.getUserId().longValue() : null;
        }
        Integer mainUserId = userMapper.findStoreOwnerIdByFranchiseId(franchiseId.intValue());
        if (mainUserId != null && mainUserId.longValue() != user.getUserId()) {
            log.info("현재 사용자(userId={})는 대표계정이 아님 → 활성 계정(userId={}) 서명 사용, franchiseId={}", user.getUserId(), mainUserId, franchiseId);
            return mainUserId.longValue();
        }
        return user.getUserId().longValue();
    }



















    /*
    사용 여부 모름
    */


    // 전체 회원 조회
    public List<UserResponse> getAllUsers() {
        return userMapper.findAllUsers().stream()
                .map(this::toDTO)
                .toList();
    }

    // 가입 승인된 회원 조회
    public List<UserResponse> getApprovedUsers() {
        return userMapper.findUsersByStatus(UserStatus.A).stream()
                .map(this::toDTO)
                .toList();
    }

    @Transactional
    public void deleteUser(int userId) {
        User user = userMapper.findById(userId);
        if (user == null) {
            throw new IllegalArgumentException("존재하지 않는 사용자입니다.");
        }

        if (Boolean.TRUE.equals(user.isDeleted())) {
            throw new IllegalStateException("이미 탈퇴한 사용자입니다.");
        }

        userMapper.markUserAsDeleted(userId);
    }

    private UserResponse toDTO(User user) {
        return UserResponse.builder()
                .id(user.getUserId())
                .loginId(user.getLoginId())
                .name(user.getName())
                .mobilePhone(user.getMobilePhone())
                .email(user.getEmail())
                .registeredAt(user.getRegisteredAt())
                .updatedAt(user.getUpdatedAt())
                .role(user.getRole())
                .status(user.getStatus())
                .franchiseIds(user.getFranchiseIds())
                .build();
    }
    /*
    사용 여부 모름
    */
}
