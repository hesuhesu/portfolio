package com.healingsam.angeljournal.owner.adminsettings.user.service;

import com.healingsam.angeljournal.owner.adminsettings.user.dto.req.Admin1004BangUserUpdateReq;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.req.AdminUserApproveReq;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.security.NoSuchAlgorithmException;
import java.security.spec.InvalidKeySpecException;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.IndexedColors;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.VerticalAlignment;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.healingsam.angeljournal.common.enums.MenuInfo;
import com.healingsam.angeljournal.common.utils.DateUtils;
import com.healingsam.angeljournal.common.utils.ExcelUtils;
import com.healingsam.angeljournal.common.utils.FileUtils;
import com.healingsam.angeljournal.common.utils.PBKDF2Util;
import com.healingsam.angeljournal.common.utils.UserUtils;
import com.healingsam.angeljournal.common.utils.tenant.CustomRoutingDataSource;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.req.AdminUserDeleteReq;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.req.AdminUserSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.req.AdminUserUpdateReq;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.req.ConfigAuthWayUpdateReq;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.res.AdminMemberStatusRes;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.res.AdminUserLoginHistoryRes;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.res.AdminUserSchoolRes;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.res.AdminUserSearchRes;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.res.AdminUserSearchWrapperRes;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.res.ConfigAuthWayRes;
import com.healingsam.angeljournal.owner.adminsettings.user.dto.res.MenuInfoRes;
import com.healingsam.angeljournal.owner.adminsettings.user.enums.AuthWayType;
import com.healingsam.angeljournal.owner.adminsettings.user.mapper.AdminUserManagementMapper;
import com.healingsam.angeljournal.owner.adminsettings.user.mapper.ConfigMapper;
import com.healingsam.angeljournal.user.auth.dto.res.SignInRes;
import com.healingsam.angeljournal.user.auth.enums.TokenType;
import com.healingsam.angeljournal.user.auth.mapper.AuthMapper;
import com.healingsam.angeljournal.user.auth.service.AuthService;
import com.healingsam.angeljournal.user.bang1004.mapper.Bang1004Mapper;
import com.healingsam.angeljournal.user.domain.Config;
import com.healingsam.angeljournal.user.domain.Member;
import com.healingsam.angeljournal.user.domain.bang1004.G5Member;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.member.mapper.MemberMapper;
import com.healingsam.angeljournal.user.school.dto.res.SchoolInfoRes;

import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.Cacheable;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class AdminUserManagementService {

    private final AdminUserManagementMapper adminUserManagementMapper;
    private final ConfigMapper configMapper;
    private final MemberMapper memberMapper;
    private final AuthMapper authMapper;
    private final AuthService authService;
    private final Bang1004Mapper bang1004Mapper;
    private final UserUtils userUtils;
    private final FileUtils fileUtils;
    private final CacheManager cacheManager;

    /**
     * 회원 검색 - 캐싱 적용
     *
     * @param request 검색 조건 및 페이지네이션 정보
     * @return 회원 검색 결과 (data + totalCount + pagination)
     */
//    @Cacheable(value = "userList", key = "'v5_' + T(String).valueOf(#request.keyword != null ? #request.keyword : '') + '_' + T(String).valueOf(#request.dbsts != null ? #request.dbsts : '') + '_' + (#request.pageNo != null ? #request.pageNo : 1) + '_' + (#request.limit != null ? #request.limit : 10)", unless = "#result == null || #result.data == null || #result.data.isEmpty()")
    public AdminUserSearchWrapperRes searchMembers(AdminUserSearchReq request) {
        // offset 계산
        request.setOffset();

        // 모든 천사방 유저 oid 조회
        List<Integer> oid = getAllBang1004UserOids();

        // 이름, 전화번호로 먼저 필터링
        List<G5Member> allUsers = null;
        if (request.getKeyword() != null && !request.getKeyword().isEmpty()) {
            CustomRoutingDataSource.setTenant();
            allUsers = adminUserManagementMapper.selectByInfo(oid, request.getKeyword());
            CustomRoutingDataSource.clear();
        }

        request.setNameHpFiltered(allUsers == null ? oid :
            allUsers.stream().map(G5Member::getMbNo).collect(Collectors.toList()));

        // 유저(member) 기준 전체 건수 먼저 조회
        int totalCount = adminUserManagementMapper.countMembers(request);

        // 페이지 구간에 해당하는 유저 목록 조회
        List<AdminUserSearchRes> memberList = adminUserManagementMapper.searchMembers(request);

        // 학교 목록에서 oid가 없으면, 삭제
        for (AdminUserSearchRes res : memberList) {
            res.setSchoolList(
                res.getSchoolList().stream().filter(e -> e.getOid() != null).toList());
        }

        enrichMenuInfoFromUsingMenu(memberList);

        // 페이지 정보 계산 (limit/pageNo 미입력 시 null 유지)
        Integer currentPage = request.getPageNo();
        Integer totalPages = null;
        if (request.getLimit() != null && request.getLimit() > 0) {
            totalPages = (int) Math.ceil((double) totalCount / request.getLimit());
        }

        log.info("회원 검색 완료: totalCount={}, pageDataCount={}", totalCount, memberList.size());

        return AdminUserSearchWrapperRes.builder()
            .data(memberList)
            .totalCount(oid.size())
            .filteredCount(totalCount)
            .currentPage(currentPage)
            .totalPages(totalPages)
            .build();
    }

    /**
     * 모든 천사방 유저 OID 조회 (캐싱 적용)
     */
//    @Cacheable(value = "bang1004UserOids", key = "'all'", unless = "#result == null || #result.isEmpty()")
    public List<Integer> getAllBang1004UserOids() {
        return adminUserManagementMapper.selectAllUserOid();
    }

    public byte[] downloadExcel(AdminUserSearchReq request)
        throws IOException {
        try {
            String fileName = "회원_목록.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            Sheet sheet = workbook.getSheetAt(0);

            // 🚀 Cell Style 재사용을 위한 캐시 생성 (64000개 제한 해결)
            CellStyle defaultCellStyle = workbook.createCellStyle();
            CellStyle numberCellStyle = workbook.createCellStyle();

            // 기본 스타일 설정
            defaultCellStyle.setAlignment(HorizontalAlignment.LEFT);
            defaultCellStyle.setVerticalAlignment(VerticalAlignment.CENTER);

            // 숫자 스타일 (템플릿 좌측 정렬에 맞춤)
            numberCellStyle.setAlignment(HorizontalAlignment.LEFT);
            numberCellStyle.setVerticalAlignment(VerticalAlignment.CENTER);

            Font redFont = workbook.createFont();
            redFont.setColor(IndexedColors.RED.getIndex());
            CellStyle redTextStyle = workbook.createCellStyle();
            redTextStyle.cloneStyleFrom(defaultCellStyle);
            redTextStyle.setFont(redFont);

            // 🚀 엑셀 다운로드용 제한 설정 (최대 10000명)
            AdminUserSearchReq excelRequest = AdminUserSearchReq.builder()
                .keyword(request.getKeyword())
                .dbsts(request.getDbsts())
                .limit(Math.min(request.getLimit(), 10000)) // 최대 10000명으로 제한
                .pageNo(1)
                .build();

            AdminUserSearchWrapperRes data = searchMembers(excelRequest);

            // 🚀 대용량 데이터 처리 로그
            int totalUsers = data.getData().size();
            System.out.println("📊 엑셀 다운로드 시작 - 총 " + totalUsers + "명의 데이터 처리");

            if (totalUsers > 8000) {
                System.out.println("⚠️  대용량 데이터 감지 - 메모리 최적화 모드 활성화");
            }

            int row = 5;
            int userNo = totalUsers; // 내림차순을 위해 전체 사용자 개수부터 시작
            int processedCount = 0;

            // 🚀 배치 처리로 메모리 효율성 개선 (500명씩 처리)
            final int BATCH_SIZE = 500;
            List<AdminUserSearchRes> userList = data.getData();

            for (int batchStart = 0; batchStart < userList.size(); batchStart += BATCH_SIZE) {
                int batchEnd = Math.min(batchStart + BATCH_SIZE, userList.size());
                List<AdminUserSearchRes> batch = userList.subList(batchStart, batchEnd);

                System.out.println(
                    "🔄 배치 처리 중: " + (batchStart + 1) + "-" + batchEnd + "/" + totalUsers);

                for (AdminUserSearchRes user : batch) {
                    processedCount++;

                    // 🚀 진행률 로그 (1000명마다)
                    if (processedCount % 1000 == 0) {
                        System.out.println(
                            "📈 엑셀 처리 진행률: " + processedCount + "/" + totalUsers + " (" +
                                String.format("%.1f", (processedCount * 100.0 / totalUsers))
                                + "%)");
                    }

                    // 학교 목록이 있으면 각 학교별로 행 생성, 없으면 기본 행 하나 생성
                    List<AdminUserSchoolRes> schools =
                        (user.getSchoolList() == null || user.getSchoolList().isEmpty())
                            ? Collections.singletonList(null)
                            : user.getSchoolList();

                    int startRow = row;
                    int schoolCount = schools.size();

                    for (int schoolIndex = 0; schoolIndex < schools.size(); schoolIndex++) {
                        var school = schools.get(schoolIndex);

                        // 🚀 스타일 재사용으로 Cell Style 제한 해결
                        Row excelRow = sheet.getRow(row);
                        if (excelRow == null) {
                            excelRow = sheet.createRow(row);
                        }

                        // 모든 행에 사용자 기본 정보 입력 (병합 전에 데이터 입력)
                        // No는 모든 행에 입력 (병합 후 하나로 보임)
                        setCellValueWithStyle(excelRow, 0, userNo + "", numberCellStyle); // A열
                        setCellValueWithStyle(excelRow, 1, user.getMemberId(),
                            defaultCellStyle); // B열
                        setCellValueWithStyle(excelRow, 2, user.getMemberName(),
                            defaultCellStyle); // C열

                        // 학교별 정보 (각 행마다 입력)
                        String schoolName = school != null ? school.getSchoolName() : "-";
                        String schoolStatus = "";
                        if (school != null) {
                            if ("Y".equals(school.getAdminWaitingYn())) {
                                schoolStatus = " (관리자 승인 대기)";
                            } else if ("N".equals(school.getApprovedYn())) {
                                schoolStatus = " (승인 대기)";
                            } else if ("Y".equals(school.getAdminYn())) {
                                schoolStatus = " (정)";
                            } else {
                                schoolStatus = " (부)";
                            }
                        }
                        // 학교별: D 학교명, E 지역 (사업자번호 열 없음)
                        setCellValueWithStyle(excelRow, 3, schoolName + schoolStatus,
                            defaultCellStyle); // D열 학교명
                        setCellValueWithStyle(excelRow, 4,
                            school != null ? school.getRegion01() : "-", defaultCellStyle); // E열 지역

                        // F~P: 템플릿 A~P 기준 (레벨~해지사유)
                        setCellValueWithStyle(excelRow, 5, user.getLevel() + "",
                            numberCellStyle); // F열 레벨
                        setCellValueWithStyle(excelRow, 6, user.getTel(),
                            defaultCellStyle); // G열 핸드폰
                        setCellValueWithStyle(excelRow, 7, user.getLoginCnt() + "",
                            numberCellStyle); // H열 로그인(횟수)
                        setCellValueWithStyle(excelRow, 8,
                            user.getRegistDt() != null ? DateUtils.yyyyMMddToDash(
                                user.getRegistDt()) : "-", defaultCellStyle); // I열 등록일
                        setCellValueWithStyle(excelRow, 9,
                            user.getLoginDt() != null ? DateUtils.yyyyMMddToDash(user.getLoginDt())
                                : "-", defaultCellStyle); // J열 최종활동일
                        setCellValueWithStyle(excelRow, 10,
                            user.getLoginStatus() != null ? user.getLoginStatus() : "-",
                            defaultCellStyle); // K열 접속상태
                        setCellValueWithStyle(excelRow, 11, excelMenuInfoText(user),
                            defaultCellStyle); // L열 이용중인 메뉴
                        setCellValueWithStyle(excelRow, 12,
                            user.getDbsts() != null && user.getDbsts().equals("A") ? "사용중" : "사용해지",
                            defaultCellStyle); // M열 사용여부
                        setCellValueWithStyle(excelRow, 13, excelAdminMemoOnly(user),
                            defaultCellStyle); // N열 관리자 메모
                        setCellValueWithStyle(excelRow, 14, excelQuitRegistDt(user),
                            redTextStyle); // O열 해지일자
                        setCellValueWithStyle(excelRow, 15, excelQuitReason(user),
                            redTextStyle); // P열 해지사유

                        row++;
                    }

                    // 학교가 2개 이상인 경우 셀 병합 적용
                    if (schoolCount > 1) {
                        int endRow = startRow + schoolCount - 1;

                        // A열(No.) 병합
                        sheet.addMergedRegion(new CellRangeAddress(startRow, endRow, 0, 0));
                        // B열(아이디) 병합
                        sheet.addMergedRegion(new CellRangeAddress(startRow, endRow, 1, 1));
                        // C열(이름) 병합
                        sheet.addMergedRegion(new CellRangeAddress(startRow, endRow, 2, 2));
                        // F열(레벨) 병합
                        sheet.addMergedRegion(new CellRangeAddress(startRow, endRow, 5, 5));
                        // G열(핸드폰)
                        sheet.addMergedRegion(new CellRangeAddress(startRow, endRow, 6, 6));
                        // H열(로그인)
                        sheet.addMergedRegion(new CellRangeAddress(startRow, endRow, 7, 7));
                        // I열(등록일)
                        sheet.addMergedRegion(new CellRangeAddress(startRow, endRow, 8, 8));
                        // J열(최종활동일)
                        sheet.addMergedRegion(new CellRangeAddress(startRow, endRow, 9, 9));
                        // K열(접속상태)
                        sheet.addMergedRegion(new CellRangeAddress(startRow, endRow, 10, 10));
                        // L열(이용중인 메뉴)
                        sheet.addMergedRegion(new CellRangeAddress(startRow, endRow, 11, 11));
                        // M열(사용여부)
                        sheet.addMergedRegion(new CellRangeAddress(startRow, endRow, 12, 12));
                        // N열(관리자 메모)
                        sheet.addMergedRegion(new CellRangeAddress(startRow, endRow, 13, 13));
                        // O열(해지일자)
                        sheet.addMergedRegion(new CellRangeAddress(startRow, endRow, 14, 14));
                        // P열(해지사유)
                        sheet.addMergedRegion(new CellRangeAddress(startRow, endRow, 15, 15));
                    }

                    userNo--; // 다음 사용자는 번호 감소 (내림차순)
                }

                // 🚀 배치 처리 완료 후 메모리 정리
                if (batchEnd % 2000 == 0 || batchEnd == totalUsers) {
                    System.gc(); // 가비지 컬렉션 제안
                }
            }

            // 🚀 엑셀 파일 생성 및 메모리 정리
            System.out.println("✅ 엑셀 데이터 처리 완료 - 파일 생성 중...");

            try (ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                workbook.write(bos);
                workbook.close();

                byte[] result = bos.toByteArray();
                System.out.println("🎉 엑셀 다운로드 완료 - 파일 크기: " + (result.length / 1024) + "KB");

                return result;
            }
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException();
        }
    }

    private static final Pattern AUTO_QUIT_MEMO_LINE = Pattern.compile("^사용해지\\(.+\\)\\s*$");

    private static String stripAutoQuitMemoLines(String memo) {
        if (memo == null || memo.isEmpty()) {
            return "";
        }
        return Arrays.stream(memo.split("\\R"))
            .map(String::trim)
            .filter(line -> !line.isEmpty() && !AUTO_QUIT_MEMO_LINE.matcher(line).matches())
            .collect(Collectors.joining("\n"))
            .trim();
    }

    /**
     * member.using_menu → MenuInfoRes (목록·엑셀 공통)
     */
    private void enrichMenuInfoFromUsingMenu(List<AdminUserSearchRes> memberList) {
        for (AdminUserSearchRes user : memberList) {
            if (user.getUsingMenu() == null || user.getUsingMenu().isBlank()) {
                continue;
            }
            try {
                MenuInfo mi = MenuInfo.valueOf(user.getUsingMenu().trim());
                user.setMenuInfo(MenuInfoRes.builder()
                    .upperMenu(mi.getUpperMenu())
                    .lowerMenu(mi.getSubMenu())
                    .build());
            } catch (IllegalArgumentException ex) {
                log.debug("using_menu enum 미등록: {}", user.getUsingMenu());
            }
        }
    }

    /**
     * 엑셀 L열: 상위 > 하위 메뉴 (menuInfo)
     */
    private String excelMenuInfoText(AdminUserSearchRes user) {
        if (user == null || user.getMenuInfo() == null) {
            return "-";
        }
        String u = user.getMenuInfo().getUpperMenu();
        String l = user.getMenuInfo().getLowerMenu();
        u = u != null ? u.trim() : "";
        l = l != null ? l.trim() : "";
        if (u.isEmpty() && l.isEmpty()) {
            return "-";
        }
        if (u.isEmpty()) {
            return l;
        }
        if (l.isEmpty()) {
            return u;
        }
        return u + " > " + l;
    }

    /**
     * 엑셀 N열: 자동 저장된 사용해지(...) 줄을 제외한 관리자 메모 본문만
     */
    private String excelAdminMemoOnly(AdminUserSearchRes user) {
        if (user == null) {
            return "-";
        }
        String memo = user.getAdminMemo();
        if (memo == null) {
            memo = "";
        }
        String base = stripAutoQuitMemoLines(memo.trim());
        return base.isEmpty() ? "-" : base;
    }

    /**
     * 엑셀 O열: 해지일자(quit_feedback), 사용중이면 "-"
     */
    private String excelQuitRegistDt(AdminUserSearchRes user) {
        if (user == null || !"D".equals(user.getDbsts())) {
            return "-";
        }
        String dt =
            user.getQuitFeedbackRegistDt() != null ? user.getQuitFeedbackRegistDt().trim() : "";
        return dt.isEmpty() ? "-" : dt;
    }

    /**
     * 엑셀 P열: 해지사유, 사용중이면 "-"
     */
    private String excelQuitReason(AdminUserSearchRes user) {
        if (user == null || !"D".equals(user.getDbsts())) {
            return "-";
        }
        String fb = user.getQuitFeedback() != null ? user.getQuitFeedback().trim() : "";
        return fb.isEmpty() ? "-" : fb;
    }

    // 천사방 게정 정보 세팅
    public void setBang1004Info(List<AdminUserSearchRes> list) {

        CustomRoutingDataSource.setTenant();

        List<G5Member> g5MemberList = bang1004Mapper.selectByIdList(
            list.stream().map(AdminUserSearchRes::getBang1004MemberOid).toList());

        Map<Integer, G5Member> infoMap = g5MemberList.stream()
            .collect(Collectors.toMap(G5Member::getMbNo, g5Member -> g5Member));

        for (AdminUserSearchRes user : list) {
            if (infoMap.get(user.getBang1004MemberOid()) == null) {
                log.error("유저 검색 실패, 천사방 유저 정보 없음 - 천사일지 유저 oid: {}, 천사방 유저 oid: {}",
                    user.getMemberOid(), user.getBang1004MemberOid());
                throw new CommonException(ExceptionCode.BANG_1004_MEMBER_NOT_FOUND);
            }

            user.setEmail(infoMap.get(user.getBang1004MemberOid()).getMbEmail());
            // 레벨은 회원 검색/정렬 기준(member.level)과 동일성을 유지하기 위해 덮어쓰지 않는다.
            user.setMemberName(infoMap.get(user.getBang1004MemberOid()).getMbName());
            user.setTel(infoMap.get(user.getBang1004MemberOid()).getMbHp());
        }
    }

    /**
     * 회원 다중 삭제
     *
     * @param request 삭제할 회원 OID 목록
     */
    @Transactional
    public void deleteMembers(AdminUserDeleteReq request) {
        int deletedCount = adminUserManagementMapper.deleteMembers(request.getMemberOids());

        // 회원 목록 캐시 무효화 (기존 캐시 역직렬화 오류 방지를 위해 직접 처리)
        evictUserListCache();

        log.info("회원 {}건 삭제 완료", deletedCount);
    }

    /**
     * 회원 복구
     *
     * @param memberOid 복구할 회원 OID
     */
    @Transactional
    public void restoreMember(Integer memberOid) {
        // 1. 먼저 회원 상태 조회 (oid로만 검색)
        AdminMemberStatusRes memberStatus = adminUserManagementMapper.selectMemberStatus(memberOid);

        // 2. 회원이 존재하지 않으면 에러
        if (memberStatus == null) {
            throw new IllegalArgumentException("회원을 찾을 수 없습니다.");
        }

        // 3. 현재 상태 확인
        String currentDbsts = memberStatus.getDbsts();

        if ("A".equals(currentDbsts)) {
            // 이미 활성 상태
            throw new IllegalArgumentException("이미 활성 상태입니다.");
        } else if (!"D".equals(currentDbsts)) {
            // 삭제 상태가 아닌 경우
            throw new IllegalArgumentException("복구할 수 없는 상태입니다. (현재 상태: " + currentDbsts + ")");
        }

        // 4. 복구 진행 (dbsts='D' → 'A')
        int restoredCount = adminUserManagementMapper.restoreMember(memberOid);
        if (restoredCount == 0) {
            throw new RuntimeException("복구 처리에 실패했습니다.");
        }

        // 회원 목록 캐시 무효화 (기존 캐시 역직렬화 오류 방지를 위해 직접 처리)
        evictUserListCache();

        log.info("회원 복구 완료: memberOid={}", memberOid);
    }

    /**
     * 회원정보 수정
     *
     * @param memberOid 수정할 회원 OID
     * @param request   수정 정보 (학교, 비밀번호, 이메일, 관리자메모)
     */
    @Transactional
    public void updateMember(Integer memberOid, AdminUserUpdateReq request)
        throws NoSuchAlgorithmException, InvalidKeySpecException {
        // 1. 학교 정보 수정 (school 테이블 + member_school 테이블)
        if (request.getSchoolList() != null && !request.getSchoolList().isEmpty()) {
            request.getSchoolList().forEach(schoolInfo -> {
                // school 테이블 업데이트
                if ((schoolInfo.getSchoolName() != null && !schoolInfo.getSchoolName().isEmpty()) ||
                    (schoolInfo.getBusinessNum() != null && !schoolInfo.getBusinessNum()
                        .isEmpty())) {
                    adminUserManagementMapper.updateSchool(schoolInfo);
                }
                // member_school의 admin_yn 업데이트 (권한 수정)
                if (schoolInfo.getAdminYn() != null) {
                    adminUserManagementMapper.updateMemberSchoolAdminYn(
                        memberOid, schoolInfo.getSchoolOid(), schoolInfo.getAdminYn());
                }
            });
        }

        // 2. member 테이블 업데이트 (이메일, 관리자메모)
        if ((request.getEmail() != null && !request.getEmail().isEmpty()) ||
            request.getAdminMemo() != null) {
            adminUserManagementMapper.updateMemberBasicInfo(memberOid, request);
        }

        // 회원 목록 캐시 무효화 (기존 캐시 역직렬화 오류 방지를 위해 직접 처리)
        evictUserListCache();

        log.info("회원정보 수정 완료: memberOid={}", memberOid);
    }

    public void updateMember1004BangInfo(Member member, Admin1004BangUserUpdateReq request)
        throws NoSuchAlgorithmException, InvalidKeySpecException {

        String email = request.getEmail();
        String pw = request.getPassword();

        if (pw != null && !pw.isEmpty()) {
            pw = PBKDF2Util.createHash(pw);
        }

        CustomRoutingDataSource.setTenant();

        G5Member g5Member = bang1004Mapper.selectById(member.getBang1004MemberOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.BANG_1004_MEMBER_NOT_FOUND));

        g5Member.setMbEmail(email);
        if (pw != null && !pw.isEmpty()) {
            g5Member.setMbPassword(pw);
            g5Member.setMbPassword2(pw);
        }

        bang1004Mapper.updateInfo(g5Member);

        // 회원 목록 캐시 무효화 (기존 캐시 역직렬화 오류 방지를 위해 직접 처리)
        evictUserListCache();

        log.info("회원정보 수정 완료: memberOid={}", member.getOid());

        CustomRoutingDataSource.clear();
    }

    /**
     * 회원 로그인 이력 조회
     *
     * @param memberOid 조회할 회원 OID
     * @return 로그인 이력 목록 (최근 1년, 최신순)
     */
    public List<AdminUserLoginHistoryRes> getLoginHistory(Integer memberOid) {
        List<AdminUserLoginHistoryRes> history = adminUserManagementMapper.selectLoginHistory(
            memberOid);
        log.info("로그인 이력 조회 완료: memberOid={}, count={}", memberOid, history.size());
        return history;
    }

    /**
     * 인증 방식 설정 조회
     *
     * @return 인증 방식 설정 (EMAIL, SMS, EMAIL|SMS)
     */
    @Transactional(readOnly = true)
    public ConfigAuthWayRes findAuthWay() {
        Config config = configMapper.selectAuthWayConfig();
        if (config == null) {
            throw new RuntimeException("AUTH_WAY 설정을 찾을 수 없습니다.");
        }
        log.info("인증 방식 조회 완료: {}", config.getValue());
        return ConfigAuthWayRes.from(config);
    }

    /**
     * 인증 방식 설정 수정 순서 상관없이 정규화됨 (EMAIL|SMS, SMS|EMAIL 모두 동일하게 처리)
     *
     * @param request 수정할 인증 방식 정보 (EMAIL, SMS, EMAIL|SMS, SMS|EMAIL 등)
     */
    @Transactional
    public void modifyAuthWay(ConfigAuthWayUpdateReq request) {
        if (request.getAuthWay() == null || request.getAuthWay().isBlank()) {
            throw new IllegalArgumentException("인증 방식은 필수입니다.");
        }

        // 사용자 입력값을 정규화된 DB 값으로 변환
        // "EMAIL|SMS", "SMS|EMAIL" 모두 "EMAIL|SMS"로 정규화됨
        String normalizedValue = AuthWayType.normalize(request.getAuthWay());

        if (normalizedValue == null) {
            throw new IllegalArgumentException(
                "유효하지 않은 인증 방식입니다. (EMAIL, SMS, EMAIL|SMS 중 하나만 가능)");
        }

        // 설정 업데이트
        int updatedCount = configMapper.updateConfigValue("AUTH_WAY", normalizedValue);

        if (updatedCount == 0) {
            throw new RuntimeException("인증 방식 업데이트에 실패했습니다.");
        }

        log.info("인증 방식 설정 수정 완료: {} → {}", request.getAuthWay(), normalizedValue);
    }

    public int realUserCount() {
        return adminUserManagementMapper.selectRealUserCount();
    }

    /**
     * 회원 목록 캐시 무효화 기존 캐시 역직렬화 오류 방지를 위해 CacheManager를 직접 사용
     */
    private void evictUserListCache() {
        try {
            var userListCache = cacheManager.getCache("userList");
            if (userListCache != null) {
                userListCache.clear();
                log.debug("회원 목록 캐시 무효화 완료");
            }
            var bang1004UserOidsCache = cacheManager.getCache("bang1004UserOids");
            if (bang1004UserOidsCache != null) {
                bang1004UserOidsCache.clear();
                log.debug("천사방 유저 OID 목록 캐시 무효화 완료");
            }
        } catch (Exception e) {
            // 캐시 무효화 실패해도 계속 진행 (기존 캐시가 없거나 오류가 있어도 무시)
            log.warn("회원 목록 캐시 무효화 중 오류 발생 (무시 가능)", e);
        }
    }

    /**
     * 🚀 Cell Style 재사용을 위한 헬퍼 메서드 Apache POI의 64000개 Cell Style 제한 문제 해결
     */
    private void setCellValueWithStyle(Row row, int columnIndex, String value, CellStyle style) {
        Cell cell = row.getCell(columnIndex);
        if (cell == null) {
            cell = row.createCell(columnIndex);
        }

        if (value != null && !value.equals("-")) {
            cell.setCellValue(value);
        } else {
            cell.setCellValue("-");
        }

        cell.setCellStyle(style);
    }

    // '승인 대기' 유저 승인 처리
    @CacheEvict(value = "userList", allEntries = true)
    public void approveMember(AdminUserApproveReq request) {

        boolean exists = adminUserManagementMapper.existsApproveWaitingInfo(request);

        if (!exists) {
            throw new CommonException("승인 대기 정보가 없습니다.", HttpStatus.BAD_REQUEST);
        }

        adminUserManagementMapper.approveWaiting(request);
    }
}
