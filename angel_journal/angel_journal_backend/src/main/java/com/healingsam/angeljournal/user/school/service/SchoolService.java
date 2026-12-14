package com.healingsam.angeljournal.user.school.service;

import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.DateUtils;
import com.healingsam.angeljournal.common.utils.StringProcessingUtils;
import com.healingsam.angeljournal.user.admin.program.management.dto.res.ProgramSettingRes;
import com.healingsam.angeljournal.user.admin.program.management.service.AdminProgramManagementService;
import com.healingsam.angeljournal.user.bizno.dto.res.BiznoRes;
import com.healingsam.angeljournal.user.bizno.service.BiznoService;
import com.healingsam.angeljournal.user.diary.enums.BannerType;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.school.dto.req.BannerTitleModifyReq;
import com.healingsam.angeljournal.user.school.dto.req.SchoolAffiliatedStudentReq;
import com.healingsam.angeljournal.user.school.dto.req.SchoolAffiliatedWorkerReq;
import com.healingsam.angeljournal.user.school.dto.req.SchoolAffiliationReq;
import com.healingsam.angeljournal.user.school.dto.req.SchoolClassReq;
import com.healingsam.angeljournal.user.school.dto.req.SchoolGradeReq;
import com.healingsam.angeljournal.user.school.dto.req.SearchSchoolMemberReq;
import com.healingsam.angeljournal.user.school.dto.req.SelectReq;
import com.healingsam.angeljournal.user.school.dto.res.SchoolAffiliatedStudentRes;
import com.healingsam.angeljournal.user.school.dto.res.SchoolAffiliatedWorkerRes;
import com.healingsam.angeljournal.user.school.dto.res.SchoolAffiliationRes;
import com.healingsam.angeljournal.user.school.dto.res.SchoolInfoRes;
import com.healingsam.angeljournal.user.school.dto.res.SchoolSearchRes;
import com.healingsam.angeljournal.user.school.dto.res.SearchSchoolMemberRes;
import com.healingsam.angeljournal.user.school.dto.res.SelectRes;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Objects;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class SchoolService {

    private final SchoolMapper schoolMapper;
    private final BiznoService biznoService;
    private final AdminProgramManagementService adminProgramManagementService;
    private final AuthUtils authUtils;

    // oid로 학교 조회
    public SchoolInfoRes findByOid(Integer oid) {
        log.info("학교 조회 시작 - oid: {}", oid);

        School school = schoolMapper.selectByOid(oid)
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        return school.toDto();
    }

    // 학교 검색 관련 필요 처리
    public SelectRes selectSchool(SelectReq request) {

        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        SelectRes response = SelectRes.builder().build();

        // 학교 사업자번호가 없는 경우, 비즈노를 통해 조회
        if (school.getBusinessNum() == null || school.getBusinessNum().isEmpty()) {

            String area = school.getRegion01() != null && !school.getRegion01().isEmpty()
                ? school.getRegion01().substring(0, 2)
                : school.getRegion02() != null && !school.getRegion02().isEmpty() ?
                    school.getRegion02().substring(0, 2) : null;

            BiznoRes biznoRes = biznoService.searchCompanyAndArea(
                school.getSchoolName(), area);

            if (biznoRes.getItems().stream().filter(Objects::nonNull).toList().size() != 1) {
                log.error("학교 BizNo 검색 실패 - 검색 결과 수 : {}, 학교 이름: {} ",
                    biznoRes.getItems().stream().filter(Objects::nonNull).toList().size(),
                    school.getSchoolName());
                throw new CommonException("현재 등록할 수 없는 학교입니다.\n고객센터로 문의해주세요.",
                    HttpStatus.BAD_REQUEST);
            }

            // 사업자 번호 추출
            String businessNum = biznoRes.getItems().getFirst().getBno()
                .replaceAll("-", "");

            // 해당 학교에 사업자 번호 업데이트
            school.setBusinessNum(businessNum);

            schoolMapper.updateBusinessNum(school);

            response.setBusinessNum(businessNum);
        }

        return response;
    }

    // 학교 검색(페이지네이션)
    public List<SchoolSearchRes> findSearchList(PaginationReq pageReq, String input) {

        log.info("학교 검색 - limit: {}, page: {}, keyword: {}", pageReq.getLimit(),
            pageReq.getPageNo(), input);

        List<School> searchResult = schoolMapper.searchSchoolPagination(pageReq.getLimit(),
            pageReq.getOffset(), input);

        List<SchoolSearchRes> searchResList = new ArrayList<>();
        for (School school : searchResult) {
            List<String> subList = Arrays.stream(school.getSchoolSub().split(",")).toList();

            SchoolSearchRes res = SchoolSearchRes.builder().oid(school.getOid())
                .zip(school.getZip())
                .addr1(school.getAddr1()).addr2(school.getAddr2())
                .businessNum(school.getBusinessNum()).type(school.getType()).schoolSub(subList)
                .schoolName(school.getSchoolName())
                .build();

            searchResList.add(res);
        }

        return searchResList;
    }

    // 학교 소속 목록 조회
    public List<SchoolAffiliationRes> findSchoolAffiliationList(Integer schoolOid,
        SchoolAffiliationReq request) {

        authUtils.isSchoolMemberBySchoolOid(schoolOid);

//        request.setYear(DateUtils.getFiscalYear(request.getYear()));

        schoolMapper.selectByOid(schoolOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        return schoolMapper.selectStudentAffiliations(schoolOid, request.getSchoolSub(),
            request.getSchoolType(), request.getYear());
    }


    // 학교 학년 목록 조회
    public List<String> findSchoolGradeList(Integer schoolOid, SchoolGradeReq request) {

        authUtils.isSchoolMemberBySchoolOid(schoolOid);

        schoolMapper.selectByOid(schoolOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        return schoolMapper.selectSchoolGrades(schoolOid, request.getSchoolSub(),
            request.getSchoolType(), request.getYear());
    }

    // 학교 특정 학년 내 반 목록 조회
    public List<String> findSchoolClassList(Integer oid, SchoolClassReq request) {

        authUtils.isSchoolMemberBySchoolOid(oid);

        schoolMapper.selectByOid(oid)
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        return schoolMapper.selectSchoolClasses(oid, request.getGrade(), request.getSchoolSub(),
            request.getSchoolType(), request.getYear());
    }

    // 특정 반 소속 학생 목록 조회
    public List<SchoolAffiliatedStudentRes> findSchoolAffiliatedStudentList(Integer schoolOid,
        SchoolAffiliatedStudentReq request) {

        authUtils.isSchoolMemberBySchoolOid(schoolOid);

        schoolMapper.selectByOid(schoolOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        // 환경설정 정렬 방식 조회
        ProgramSettingRes programSetting = adminProgramManagementService.findProgramSetting();

        return schoolMapper.selectAffiliatedStudentList(schoolOid, request.getYear(),
            request.getGrade(),
            request.getClassName(), request.getSchoolSub(), request.getSchoolType(),
            programSetting.getStudentRegistSort()).stream().map(
            e -> SchoolAffiliatedStudentRes.builder().oid(e.getOid()).schoolOid(e.getSchoolOid())
                .grade(e.getGrade())
                .className(e.getClassName()).name(e.getName()).specialYn(e.getSpecialYn())
                .tocareYn(e.getTocareYn()).gender(e.getGender()).caution(e.getCaution())
                .healthMemo(e.getHealthMemo())
                .stdNo(e.getStdNo()).build()).toList();
    }

    // 특정 학교 소속 교직원 목록 조회
    public List<SchoolAffiliatedWorkerRes> findSchoolAffiliatedWorkerList(Integer schoolOid,
        SchoolAffiliatedWorkerReq request) {

        authUtils.isSchoolMemberBySchoolOid(schoolOid);

        schoolMapper.selectByOid(schoolOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        // 환경설정 정렬 방식 조회
        ProgramSettingRes programSetting = adminProgramManagementService.findProgramSetting();

        return schoolMapper.selectAffiliatedWorkerList(schoolOid, request.getCategory().name(),
            request.getYear(), programSetting.getEmployeeRegistSort()).stream().map(
            e -> SchoolAffiliatedWorkerRes.builder().oid(e.getOid()).schoolOid(e.getSchoolOid())
                .name(e.getName()).category(e.getCategory())
                .idfyNo(e.getIdfyNo())
                .tocareYn(e.getTocareYn()).gender(e.getGender())
                .healthMemo(e.getHealthMemo()).transferedYn(e.getTransferedYn())
                .build()).toList();
    }

    // 학교 소속 학생/교직원 검색
    public List<SearchSchoolMemberRes> findSchoolMember(SearchSchoolMemberReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        return schoolMapper.searchSchoolMember(request);
    }

    // 메인 배너 제목 수정
    public void modifyBannerTitle(BannerTitleModifyReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        request.setTitle(StringProcessingUtils.getNullableValue(request.getTitle()));

        log.info("메인페이지 배너 제목 수정 - schoolOid: {}, type: {}, new title: {}", request.getSchoolOid(),
            request.getType() == BannerType.A ? "배너1" : "배너2", request.getTitle());

        schoolMapper.updateBannerTitle(request);
    }

    // 학교 구분 목록
    public Set<String> schoolSubList(int schoolOid) {

        School school = schoolMapper.selectByOid(schoolOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        if (!school.getType().equals("A")) { // 병설이 아니면
            return Set.of(school.getType());
        }

        return new HashSet<>(Arrays.stream(school.getSchoolSub().split(",")).toList());
    }
}
