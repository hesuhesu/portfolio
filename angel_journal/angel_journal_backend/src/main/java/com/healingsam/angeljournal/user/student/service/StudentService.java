package com.healingsam.angeljournal.user.student.service;

import com.healingsam.angeljournal.user.student.dto.res.StudentCheckRes;
import jakarta.validation.Valid;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;
import java.util.stream.Stream;

import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;

import lombok.extern.slf4j.Slf4j;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.enums.UpsertType;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.DateUtils;
import com.healingsam.angeljournal.common.utils.ExcelUtils;
import com.healingsam.angeljournal.common.utils.FileUtils;
import com.healingsam.angeljournal.common.utils.MessageUtils;
import com.healingsam.angeljournal.common.utils.StringProcessingUtils;
import com.healingsam.angeljournal.user.admin.program.management.service.AdminProgramManagementService;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.domain.Student;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import com.healingsam.angeljournal.user.student.dto.req.StudentExcelReq;
import com.healingsam.angeljournal.user.student.dto.req.StudentHealthModifyReq;
import com.healingsam.angeljournal.user.student.dto.req.StudentListReq;
import com.healingsam.angeljournal.user.student.dto.req.StudentModifyReq;
import com.healingsam.angeljournal.user.student.dto.req.StudentSaveReq;
import com.healingsam.angeljournal.user.student.dto.req.StudentSaveReqWrapper;
import com.healingsam.angeljournal.user.student.dto.req.StudentTransferReq;
import com.healingsam.angeljournal.user.student.dto.res.RemoveCheckRes;
import com.healingsam.angeljournal.user.student.dto.res.StudentBatchSaveRes;
import com.healingsam.angeljournal.user.student.dto.res.StudentCountRes;
import com.healingsam.angeljournal.user.student.dto.res.StudentSaveRes;
import com.healingsam.angeljournal.user.student.dto.res.StudentSkippedRes;
import com.healingsam.angeljournal.user.student.enums.StudentExcelType;
import com.healingsam.angeljournal.user.student.mapper.StudentMapper;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class StudentService {

    private final SchoolMapper schoolMapper;
    private final StudentMapper studentMapper;
    private final FileUtils fileUtils;
    private final AuthUtils authUtils;
    private final AdminProgramManagementService adminProgramManagementService;

    // 학생 목록
    public List<Student> findStudentList(StudentListReq request) {

//        request.setYear(DateUtils.getFiscalYear(request.getYear()));

        // 환경설정 값 조회
//        ProgramSettingRes programSetting = adminProgramManagementService.findProgramSetting();

//        request.setStudentRegistSort(programSetting.getStudentRegistSort());

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        // 🚀 성능 최적화: 조건에 따른 스마트 쿼리 선택
        boolean isLargeDataset = request.getLimit() != null && request.getLimit() > 200;
        boolean hasNameSearch = request.getName() != null && !request.getName().trim().isEmpty();
        boolean needsComplexSort = !isLargeDataset || hasNameSearch;

        long startTime = System.currentTimeMillis();
        List<Student> result;

        if (needsComplexSort) {
            // 일반 쿼리: 복잡한 정렬 필요한 경우
            log.debug("일반 쿼리 사용 - 복잡한 정렬 적용");
            result = studentMapper.selectStudentList(request);
        } else {
            // 고속 쿼리: 대용량 + 이름 검색 없음
            log.info("🚀 고속 쿼리 사용 - limit: {}", request.getLimit());
            result = studentMapper.selectStudentListFast(request);
        }

        long queryTime = System.currentTimeMillis() - startTime;
        if (queryTime > 1000) {
            log.warn("⚠️ 느린 쿼리 감지 - {}ms, 조건: limit={}, name={}",
                queryTime, request.getLimit(), request.getName());
        } else {
            log.debug("쿼리 실행 완료 - {}ms", queryTime);
        }

        // 🚀 성능 통계 로깅
        if (result != null) {
            log.info("조회 완료 - 결과: {}건, 시간: {}ms, 쿼리타입: {}",
                result.size(), queryTime, needsComplexSort ? "일반" : "고속");
        }

        return result;
    }

    // 인원 수
    public List<StudentCountRes> findStudentListCount(StudentListReq request) {
        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());
        return studentMapper.selectStudentListCount(request);
    }

    // 테이블 내용 엑셀 다운로드
    public byte[] downloadExcel(StudentListReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        request.setOffset(null);
        request.setLimit(null);

        List<Student> studentList = findStudentList(request);

        if (studentList.isEmpty()) {
            throw new CommonException(ExceptionCode.STUDENT_LIST_NOT_EXISTS, HttpStatus.NO_CONTENT);
        }

        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        try {
            String fileName = "학생_목록.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            Sheet sheet = workbook.getSheetAt(0); // 첫 번째 시트

            // 학교명
            sheet.getRow(2).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                "학교명 : " + school.getSchoolName() + (school.getType().equals("A") ? "("
                    + request.getSchoolSub().getDescription() + ")" : ""));

            // 학년도
            sheet.getRow(3).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(request.getYear() + " 학년도");

            int row = 5;
            for (int i = 1; i <= studentList.size(); i++) {

                Student student = studentList.get(i - 1);

                Row currentRow = sheet.getRow(row);
                if (currentRow == null) {
                    currentRow = sheet.createRow(row);
                }

                // 윗 행 셀 스타일 복사 (입력 첫 행 제외)
                if (row > 5) {
                    for (int j = 0; j <= 11; j++) {
                        currentRow.getCell(j, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                            .setCellStyle(sheet.getRow(row - 1)
                                .getCell(j, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                                .getCellStyle());
                    }
                }

                // No
                currentRow.getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(i);

                // 개인번호
                currentRow.getCell(1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(student.getStdidfyNo());

                // 학년
                currentRow.getCell(2, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(student.getGrade());

                // 반
                currentRow.getCell(3, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(student.getClassName());

                // 번호
                currentRow.getCell(4, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(student.getStdNo());

                // 이름
                currentRow.getCell(5, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(student.getName());

                // 성별
                currentRow.getCell(6, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                    student.getGender().equals("M") ? "남성"
                        : student.getGender().equals("F") ? "여성" : "기타");

                // 요양호
                currentRow.getCell(7, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(student.getTocareYn().equals("Y") ? "해당" : "");

                // 특수반
                currentRow.getCell(8, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(student.getSpecialYn().equals("Y") ? "해당" : "");

                // 건강상태
                currentRow.getCell(9, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(student.getHealthMemo());

                // 주의사항
                currentRow.getCell(10, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(student.getCaution());

                row++;
            }

            try (ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                workbook.write(bos);
                workbook.close();
                return bos.toByteArray();
            }
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException();
        }
    }

    @Transactional
    public StudentBatchSaveRes saveStudent2(StudentSaveReqWrapper request) {

        List<StudentSaveReq> list = request.getList();

        List<Integer> schOidList = list.stream().map(StudentSaveReq::getSchoolOid).distinct()
            .toList();

        for (int schOid : schOidList) {
            authUtils.isSchoolMemberBySchoolOid(schOid);
        }

        // 1. 배치 내 학년, 반, 번호 중복 체크
        validateNoDuplicateNumbersInBatch(list);

        if (list.isEmpty()) {
            throw new CommonException(ExceptionCode.INVALID_CONDITION);
        }

        int total = list.size();
        int registeredCount = 0;
        int skippedIncomingCount = 0;
        List<StudentSkippedRes> skippedList = new ArrayList<>();
        // 스킵되는 "미등록 명단"은 (학년-반-번호-이름)이 중복될 수 있으므로 unique 처리
        Set<String> skippedKeySet = new HashSet<>();

        String year = list.getFirst().getYear();
        int schoolOid = list.getFirst().getSchoolOid();
        String schoolSub = list.getFirst().getSchoolSub().name();

        School school = schoolMapper.selectByOid(schoolOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        // 학교 구분 유효성 체크
        boolean subValid = false;
        String schoolType = school.getType();

        if (schoolType.equals("A")) {
            String[] schoolSubList = school.getSchoolSub().split(",");
            for (String sub : schoolSubList) {
                if (sub.equals(schoolSub)) {
                    subValid = true;
                    break;
                }
            }
        } else {
            if (schoolType.equals(schoolSub)) {
                subValid = true;
            }
        }

        if (!subValid) {
            throw new CommonException(ExceptionCode.SCHOOL_SUB_NOT_CONTAINS);
        }

        // 특정 연도 학교 모든 학생 조회 (전출 제외)
        List<Student> allStudents = new ArrayList<>(
            studentMapper.selectBySchoolAndYear(schoolOid, schoolSub, year)
                .stream()
                .filter(e -> e.getTransferedYn() == null || !e.getTransferedYn().equals("Y"))
                .toList());

        // 학생 번호 누락 목록 필터링
        List<String> stdNoEmptyList = allStudents.stream()
            .filter(e -> e.getStdNo() == null || e.getStdNo().isEmpty())
            .map(e -> e.getGrade() + "-" + e.getClassName() + " " + e.getName()).toList();

        if (!stdNoEmptyList.isEmpty()) {

            throw new CommonException(
                "누락된 학생 번호를 먼저 입력해주세요.\n" + String.join("\n", stdNoEmptyList),
                HttpStatus.BAD_REQUEST);
        }

        // 실제로 변경이 발생한 row(oid)만 update 처리하기 위한 집합
        // (기존 allStudents 전부를 update 하던 로직이 성능 병목이었습니다.)
        Set<Integer> dirtyOidSet = new HashSet<>();

        for (StudentSaveReq req : list) {
            String grade = req.getGrade();
            String className = req.getClassName();
            String name = req.getName();

            // 학년, 반, 이름으로 기존 데이터에서 조회
            List<Student> filteredGradeClassName = allStudents.stream().filter(
                e -> e.getGrade().equals(grade) && e.getClassName().equals(className) && e.getName()
                    .equals(name)).toList();

            if (!filteredGradeClassName.isEmpty()) {
                if (request.getType() == UpsertType.INSERT) {
                    // 개별 등록: 같은 학년-반-이름이 있어도 stdNo가 다르면 "동명이인"으로 신규 등록 허용
                    Student sameStdNoEntity = filteredGradeClassName.stream()
                        .filter(e -> e.getStdNo() != null && e.getStdNo().equals(req.getStdNo()))
                        .findFirst()
                        .orElse(null);

                    if (sameStdNoEntity != null) {
                        // stdNo까지 동일하면 기존 학생 업데이트
                        sameStdNoEntity.setGrade(grade);
                        sameStdNoEntity.setClassName(className);
                        sameStdNoEntity.setName(name);
                        sameStdNoEntity.setStdNo(req.getStdNo());
                        sameStdNoEntity.setGender(req.getGender().name());
                        sameStdNoEntity.setStdidfyNo(req.getStdidfyNo());
                        sameStdNoEntity.setTocareYn(req.getTocareYn() == null
                            ? sameStdNoEntity.getTocareYn()
                            : req.getTocareYn() ? "Y" : "N");
                        sameStdNoEntity.setSpecialYn(req.getSpecialYn() == null
                            ? sameStdNoEntity.getSpecialYn()
                            : req.getSpecialYn() ? "Y" : "N");
                        sameStdNoEntity.setHealthMemo(
                            req.getHealthMemo() == null || req.getHealthMemo().isEmpty()
                                ? sameStdNoEntity.getHealthMemo()
                                : req.getHealthMemo());
                        sameStdNoEntity.setCaution(
                            req.getCaution() == null || req.getCaution().isEmpty()
                                ? sameStdNoEntity.getCaution()
                                : req.getCaution());
                        sameStdNoEntity.setLts(true); // 최신 데이터 표시
                        if (sameStdNoEntity.getOid() != null) {
                            dirtyOidSet.add(sameStdNoEntity.getOid());
                        }
                        registeredCount++;
                    } else {
                        // stdNo가 다르면 insert (동명이인 허용)
                        Student newStudent = req.toEntity();

                        if (newStudent.getTocareYn() == null) {
                            newStudent.setTocareYn("N");
                        }

                        if (newStudent.getSpecialYn() == null) {
                            newStudent.setSpecialYn("N");
                        }

                        newStudent.setLts(true);
                        allStudents.add(newStudent);
                        registeredCount++;
                    }
                } else {
                    // 일괄 등록(UPDATE):
                    // 1) (학년-반-이름)이 DB에 "여러 명"이면 어떤 stdNo로 덮어써야 할지 불명확하므로 스킵(미등록 명단에 기존 동명이인 표시)
                    // 2) "한 명"이면 해당 학생을 incoming 데이터 기준으로 덮어쓰기(update)
                    if (filteredGradeClassName.size() > 1) {
                        skippedIncomingCount++;

                        // 미등록 명단은 "엑셀(입력 데이터)" 기준으로 보여줘야 함.
                        // 따라서 DB에 이미 존재하는 다중 동명이인(conflict) 값을 넣지 않고, incoming(req) 값을 그대로 기록.
                        String incomingKey =
                            grade + '-' + className + '-' + req.getStdNo() + '-' + name;
                        if (skippedKeySet.add(incomingKey)) {
                            skippedList.add(StudentSkippedRes.builder()
                                .grade(grade)
                                .className(className)
                                .stdNo(req.getStdNo())
                                .name(name)
                                .build());
                        }
                        continue;
                    }

                    Student entity = filteredGradeClassName.getFirst();
                    entity.setGrade(grade);
                    entity.setClassName(className);
                    entity.setName(name);
                    entity.setStdNo(req.getStdNo());
                    entity.setGender(req.getGender().name());
                    entity.setStdidfyNo(req.getStdidfyNo());
                    entity.setTocareYn(req.getTocareYn() == null
                        ? entity.getTocareYn()
                        : req.getTocareYn() ? "Y" : "N");
                    entity.setSpecialYn(req.getSpecialYn() == null
                        ? entity.getSpecialYn()
                        : req.getSpecialYn() ? "Y" : "N");
                    entity.setHealthMemo(
                        req.getHealthMemo() == null || req.getHealthMemo().isEmpty()
                            ? entity.getHealthMemo()
                            : req.getHealthMemo());
                    entity.setCaution(
                        req.getCaution() == null || req.getCaution().isEmpty()
                            ? entity.getCaution()
                            : req.getCaution());
                    entity.setLts(true);
                    if (entity.getOid() != null) {
                        dirtyOidSet.add(entity.getOid());
                    }
                    registeredCount++;
                }
            } else {
                Student newStudent = req.toEntity();

                if (newStudent.getTocareYn() == null) {
                    newStudent.setTocareYn("N");
                }

                if (newStudent.getSpecialYn() == null) {
                    newStudent.setSpecialYn("N");
                }

                newStudent.setLts(true);

                allStudents.add(newStudent);
                registeredCount++;
            }
        }

        // '학년-반-번호' 조합 추출 (중복 제외)
        Set<String> gradeClassStdNoGroupList = new HashSet<>();
        for (Student student : allStudents) {
            gradeClassStdNoGroupList.add(
                student.getGrade() + "-" + student.getClassName() + "-" + student.getStdNo());
        }

        for (String gcs : gradeClassStdNoGroupList) {
            String[] split = gcs.split("-");
            String grade = split[0];
            String className = split[1];
            String stdNo = split[2];

            // 학년, 반, 번호로 필터링
            List<Student> filteredGradeClassStdNo = allStudents.stream().filter(
                e -> e.getGrade().equals(grade) && e.getClassName().equals(className)
                    && e.getStdNo().equals(stdNo)).toList();

            if (filteredGradeClassStdNo.size() <= 1) {
                continue;
            }

            List<Student> ltsList = filteredGradeClassStdNo.stream()
                .filter(e -> e.getLts() != null && e.getLts()).toList();

            if (!ltsList.isEmpty()) {
                filteredGradeClassStdNo.stream().filter(e -> e.getLts() == null || !e.getLts())
                    .toList().forEach(e -> {
                        e.setTransferedYn("Y");
                        e.setTransferedDt(DateUtils.getTodayAsYYYYMMDD2());
                        if (e.getOid() != null) {
                            dirtyOidSet.add(e.getOid());
                        }
                    });
            }
        }

        for (Student student : allStudents) {
            if (student.getOid() == null) {
                studentMapper.insertStudent(student);
            } else if (dirtyOidSet.contains(student.getOid())) {
                studentMapper.updateByOid(student);
            }
        }

        return StudentBatchSaveRes.builder()
            .total(total)
            .registeredCount(registeredCount)
            .skippedCount(skippedIncomingCount)
            .skippedList(skippedList)
            .build();
    }

    // 학생 등록
    @Transactional
    public List<StudentSaveRes> saveStudent(StudentSaveReqWrapper request) {

        // 1. 배치 내 학년, 반, 번호 중복 체크
        validateNoDuplicateNumbersInBatch(request.getList());

        // 2. 번호 교환 패턴 감지 및 안전 처리
        return processStudentsSafely(request);
    }

    // 기존 저장 로직 (백업용 - 사용하지 않음)
    @Deprecated
    private List<StudentSaveRes> saveStudentLegacy(StudentSaveReqWrapper request) {
        List<StudentSaveRes> response = new ArrayList<>();
        String todayDate = DateUtils.getTodayAsYYYYMMDD2();
        LocalDateTime now = LocalDateTime.now().withNano(0);
        AuthenticationObject ao = authUtils.getPrincipal();

        for (StudentSaveReq studentSaveReq : request.getList()) {
            School school = schoolMapper.selectByOid(studentSaveReq.getSchoolOid())
                .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

            // 학교 구분 유효성 체크
            boolean subValid = false;
            String schoolType = school.getType();

            if (schoolType.equals("A")) {
                String[] schoolSubList = school.getSchoolSub().split(",");
                for (String sub : schoolSubList) {
                    if (sub.equals(studentSaveReq.getSchoolSub().name())) {
                        subValid = true;
                        break;
                    }
                }
            } else {
                if (schoolType.equals(studentSaveReq.getSchoolSub().name())) {
                    subValid = true;
                }
            }

            if (!subValid) {
                throw new CommonException(ExceptionCode.SCHOOL_SUB_NOT_CONTAINS);
            }

            Student entity = studentSaveReq.toEntity();

            // 1. 학년, 반, 이름으로 조회 (덮어쓰기 우선)
            List<Student> existingStudentsByName = studentMapper.selectByAcademicInfoAndName(
                entity);
            existingStudentsByName = existingStudentsByName.stream()
                .filter(student -> !"Y".equals(student.getTransferedYn())).toList();

            if (!existingStudentsByName.isEmpty()) {
                // 학년, 반, 이름이 같은 학생이 존재하면 다른 값들 업데이트 (번호 변경 포함)
                Student existingStudent = existingStudentsByName.get(0);

                // 🔄 번호가 다른 경우 → 기존 번호와 새 번호의 다른 학생들을 전출 처리하고 새 번호로 업데이트
                if (!existingStudent.getStdNo().equals(entity.getStdNo())) {
                    log.info("🔄 번호 이동 감지: {}학년 {}반 '{}' 학생이 {}번에서 {}번으로 이동",
                        entity.getGrade(), entity.getClassName(), entity.getName(),
                        existingStudent.getStdNo(), entity.getStdNo());

                    // 🔄 1. 기존 번호에 다른 학생이 있는지 확인 (같은 이름의 학생 제외)
                    Student tempStudentOld = Student.builder()
                        .year(entity.getYear())
                        .grade(entity.getGrade())
                        .className(entity.getClassName())
                        .stdNo(existingStudent.getStdNo())
                        .schoolOid(entity.getSchoolOid())
                        .schoolSub(entity.getSchoolSub())
                        .build();

                    List<Student> studentsAtOldPosition = studentMapper.selectByAcademicInfo(
                        tempStudentOld);
                    studentsAtOldPosition = studentsAtOldPosition.stream()
                        .filter(s -> !"Y".equals(s.getTransferedYn()) &&
                            !s.getOid().equals(existingStudent.getOid()) &&
                            !s.getName().equals(entity.getName()))
                        .toList();

                    // 기존 번호에 다른 학생이 있으면 전출 처리
                    for (Student studentAtOldPosition : studentsAtOldPosition) {
                        log.info(
                            "🔄 기존 번호에 다른 학생 발견: {}학년 {}반 {}번 (기존: '{}', 신규: '{}') - 기존 학생 전출 처리",
                            entity.getGrade(), entity.getClassName(), existingStudent.getStdNo(),
                            studentAtOldPosition.getName(), entity.getName());

                        studentAtOldPosition.setTransferedYn("Y");
                        studentAtOldPosition.setTransferedDt(todayDate);
                        studentAtOldPosition.setUpdateDt(now);
                        studentAtOldPosition.setUpdateMemoid(ao.getMember().getOid());
                        studentMapper.updateTransfer(studentAtOldPosition);

                        log.info("✅ 기존 번호의 다른 학생 전출 처리 완료: {}학년 {}반 {}번 {}",
                            studentAtOldPosition.getGrade(), studentAtOldPosition.getClassName(),
                            studentAtOldPosition.getStdNo(), studentAtOldPosition.getName());
                    }

                    // 🔄 2. 새 번호에 다른 학생이 있는지 확인
                    Student tempStudentNew = Student.builder()
                        .year(entity.getYear())
                        .grade(entity.getGrade())
                        .className(entity.getClassName())
                        .stdNo(entity.getStdNo())
                        .schoolOid(entity.getSchoolOid())
                        .schoolSub(entity.getSchoolSub())
                        .build();

                    List<Student> studentsAtNewPosition = studentMapper.selectByAcademicInfo(
                        tempStudentNew);
                    studentsAtNewPosition = studentsAtNewPosition.stream()
                        .filter(s -> !"Y".equals(s.getTransferedYn()) && !s.getOid()
                            .equals(existingStudent.getOid()))
                        .toList();

                    // 새 번호에 다른 학생이 있으면 전출 처리
                    for (Student studentAtNewPosition : studentsAtNewPosition) {
                        log.info(
                            "🔄 새 번호에 다른 학생 발견: {}학년 {}반 {}번 (기존: '{}', 신규: '{}') - 기존 학생 전출 처리",
                            entity.getGrade(), entity.getClassName(), entity.getStdNo(),
                            studentAtNewPosition.getName(), entity.getName());

                        studentAtNewPosition.setTransferedYn("Y");
                        studentAtNewPosition.setTransferedDt(todayDate);
                        studentAtNewPosition.setUpdateDt(now);
                        studentAtNewPosition.setUpdateMemoid(ao.getMember().getOid());
                        studentMapper.updateTransfer(studentAtNewPosition);

                        log.info("✅ 새 번호의 기존 학생 전출 처리 완료: {}학년 {}반 {}번 {}",
                            studentAtNewPosition.getGrade(), studentAtNewPosition.getClassName(),
                            studentAtNewPosition.getStdNo(), studentAtNewPosition.getName());
                    }
                }

                entity.setOid(existingStudent.getOid()); // 기존 학생의 OID 설정

                int result = studentMapper.updateByOid(entity);

                if (result < 1) {
                    log.error("학생 정보 업데이트 실패 - name: {}", studentSaveReq.getName());
                    throw new CommonException(ExceptionCode.STUDENT_INSERT_ERROR,
                        HttpStatus.INTERNAL_SERVER_ERROR);
                }
            } else {
                // 2. 학년, 반, 번호로 조회 (같은 번호에 다른 학생이 있는지 확인)
                List<Student> existingStudentsByNumber = studentMapper.selectByAcademicInfo(entity);
                existingStudentsByNumber = existingStudentsByNumber.stream()
                    .filter(student -> !"Y".equals(student.getTransferedYn())).toList();

                if (!existingStudentsByNumber.isEmpty()) {
                    // 같은 번호에 다른 학생이 있으면 → 기존 학생 전출 처리 후 새 학생 등록
                    Student existingStudent = existingStudentsByNumber.get(0);

                    // 🔄 이름이 다른 경우 → 기존 학생을 전출 처리하고 새 학생 등록
                    if (!existingStudent.getName().equals(entity.getName())) {
                        log.info(
                            "🔄 같은 번호에 다른 이름 발견: {}학년 {}반 {}번 (기존: '{}', 신규: '{}') - 기존 학생 전출 처리 후 새 학생 등록",
                            entity.getGrade(), entity.getClassName(), entity.getStdNo(),
                            existingStudent.getName(), entity.getName());

                        existingStudent.setTransferedYn("Y");
                        existingStudent.setTransferedDt(todayDate);
                        existingStudent.setUpdateDt(now);
                        existingStudent.setUpdateMemoid(ao.getMember().getOid());
                        studentMapper.updateTransfer(existingStudent);

                        log.info("✅ 기존 번호 학생 전출 처리 완료: {}학년 {}반 {}번 {}",
                            existingStudent.getGrade(), existingStudent.getClassName(),
                            existingStudent.getStdNo(), existingStudent.getName());

                        // 🔄 기존 학생을 전출 처리한 후, 새 학생을 새로 등록 (OID 설정 안 함)
                        int result = studentMapper.insertStudent(entity);

                        if (result < 1) {
                            log.error("학생 정보 생성 실패 - name: {}", studentSaveReq.getName());
                            throw new CommonException(ExceptionCode.STUDENT_INSERT_ERROR,
                                HttpStatus.INTERNAL_SERVER_ERROR);
                        }
                    } else {
                        // 같은 이름이면 기존 학생 업데이트
                        entity.setOid(existingStudent.getOid());
                        int result = studentMapper.updateByOid(entity);

                        if (result < 1) {
                            log.error("학생 정보 업데이트 실패 - stdNo: {}", studentSaveReq.getStdNo());
                            throw new CommonException(ExceptionCode.STUDENT_INSERT_ERROR,
                                HttpStatus.INTERNAL_SERVER_ERROR);
                        }
                    }
                } else {
                    // 3. 완전히 새로운 학생으로 삽입
                    int result = studentMapper.insertStudent(entity);

                    if (result < 1) {
                        log.error("학생 정보 생성 실패 - name: {}", studentSaveReq.getName());
                        throw new CommonException(ExceptionCode.STUDENT_INSERT_ERROR,
                            HttpStatus.INTERNAL_SERVER_ERROR);
                    }
                }
            }

            response.add(
                StudentSaveRes.builder().oid(entity.getOid()).stdNo(entity.getStdNo()).build());
        }

        return response;
    }

    // 🔄 안전한 학생 처리 (번호 교환 문제 해결)
    @Transactional
    public List<StudentSaveRes> processStudentsSafely(StudentSaveReqWrapper request) {
        List<StudentSaveRes> response = new ArrayList<>();

        // 1. 요청 분석: 이름별, 번호별 매핑
        Map<String, StudentSaveReq> requestByName = new HashMap<>();
        Map<String, StudentSaveReq> requestByNumber = new HashMap<>();

        for (StudentSaveReq req : request.getList()) {
            String nameKey = buildKey(req.getYear(), req.getGrade(), req.getClassName(),
                req.getName());
            String numberKey = buildKey(req.getYear(), req.getGrade(), req.getClassName(),
                req.getStdNo());

            requestByName.put(nameKey, req);
            requestByNumber.put(numberKey, req);
        }

        // 2. 기존 학생 조회: 이름별, 번호별 매핑
        Map<String, Student> existingByName = new HashMap<>();
        Map<String, Student> existingByNumber = new HashMap<>();

        for (StudentSaveReq req : request.getList()) {
            Student entity = req.toEntity();

            // 이름으로 조회
            List<Student> byName = studentMapper.selectByAcademicInfoAndName(entity);
            byName = byName.stream().filter(s -> !"Y".equals(s.getTransferedYn())).toList();
            if (!byName.isEmpty()) {
                String nameKey = buildKey(entity.getYear(), entity.getGrade(),
                    entity.getClassName(), entity.getName());
                existingByName.put(nameKey, byName.get(0));
            }

            // 번호로 조회
            List<Student> byNumber = studentMapper.selectByAcademicInfo(entity);
            byNumber = byNumber.stream().filter(s -> !"Y".equals(s.getTransferedYn())).toList();
            if (!byNumber.isEmpty()) {
                String numberKey = buildKey(entity.getYear(), entity.getGrade(),
                    entity.getClassName(), entity.getStdNo());
                existingByNumber.put(numberKey, byNumber.get(0));
            }
        }

        // 3. 교환 패턴 감지
        Set<String> exchangePatterns = detectExchangePatterns(requestByName, requestByNumber,
            existingByName, existingByNumber);

        // 4. 교환 패턴이 있으면 임시 번호 사용
        if (!exchangePatterns.isEmpty()) {
            log.info("🔄 번호 교환 패턴 감지됨: {} 패턴", exchangePatterns.size());
            return processWithTemporaryNumbers(request, exchangePatterns);
        }

        // 5. 교환 패턴이 없으면 기존 방식으로 처리
        return processStudentsNormally(request);
    }

    // 키 생성 헬퍼 메소드
    private String buildKey(String year, String grade, String className, String value) {
        return year + "-" + grade + "-" + className + "-" + value;
    }

    // 교환 패턴 감지
    private Set<String> detectExchangePatterns(
        Map<String, StudentSaveReq> requestByName,
        Map<String, StudentSaveReq> requestByNumber,
        Map<String, Student> existingByName,
        Map<String, Student> existingByNumber) {

        Set<String> patterns = new HashSet<>();

        for (StudentSaveReq req : requestByName.values()) {
            String nameKey = buildKey(req.getYear(), req.getGrade(), req.getClassName(),
                req.getName());
            String numberKey = buildKey(req.getYear(), req.getGrade(), req.getClassName(),
                req.getStdNo());

            Student existingStudent = existingByName.get(nameKey);
            Student studentAtNewPosition = existingByNumber.get(numberKey);

            // 기존 학생이 있고, 새 자리에 다른 학생이 있는 경우
            if (existingStudent != null && studentAtNewPosition != null &&
                !existingStudent.getOid().equals(studentAtNewPosition.getOid())) {

                // 새 자리의 학생도 요청에 포함되어 있는지 확인
                String conflictNameKey = buildKey(req.getYear(), req.getGrade(), req.getClassName(),
                    studentAtNewPosition.getName());
                StudentSaveReq conflictRequest = requestByName.get(conflictNameKey);

                if (conflictRequest != null) {
                    // 교환 패턴 발견!
                    String pattern = req.getName() + "↔" + studentAtNewPosition.getName();
                    patterns.add(pattern);
                    log.info("🔄 교환 패턴 감지: {} ({}번 ↔ {}번)", pattern, existingStudent.getStdNo(),
                        req.getStdNo());
                }
            }
        }

        return patterns;
    }

    // 임시 번호를 사용한 안전한 처리
    private List<StudentSaveRes> processWithTemporaryNumbers(StudentSaveReqWrapper request,
        Set<String> exchangePatterns) {
        List<StudentSaveRes> response = new ArrayList<>();

        // 임시 번호 시작값 (999부터 역순으로)
        int tempNumber = 999;
        Map<String, String> tempNumberMap = new HashMap<>();

        String todayDate = DateUtils.getTodayAsYYYYMMDD2();
        LocalDateTime now = LocalDateTime.now().withNano(0);
        AuthenticationObject ao = authUtils.getPrincipal();

        // 1단계: 교환이 필요한 학생들을 임시 번호로 이동
        for (StudentSaveReq req : request.getList()) {
            Student entity = req.toEntity();

            // 이름으로 기존 학생 찾기
            List<Student> existingByName = studentMapper.selectByAcademicInfoAndName(entity);
            existingByName = existingByName.stream().filter(s -> !"Y".equals(s.getTransferedYn()))
                .toList();

            if (!existingByName.isEmpty()) {
                Student existingStudent = existingByName.get(0);

                // 번호가 바뀌는 경우
                if (!existingStudent.getStdNo().equals(entity.getStdNo())) {
                    // 새 자리에 다른 학생이 있는지 확인
                    List<Student> studentsAtNewPosition = studentMapper.selectByAcademicInfo(
                        entity);
                    studentsAtNewPosition = studentsAtNewPosition.stream()
                        .filter(s -> !"Y".equals(s.getTransferedYn()) && !s.getOid()
                            .equals(existingStudent.getOid()))
                        .toList();

                    if (!studentsAtNewPosition.isEmpty()) {
                        Student conflictStudent = studentsAtNewPosition.get(0);
                        String conflictName = conflictStudent.getName();

                        // 충돌 학생도 요청에 포함되어 있는지 확인 (교환 패턴)
                        boolean isExchange = request.getList().stream()
                            .anyMatch(r -> r.getName().equals(conflictName));

                        if (isExchange) {
                            // 교환 패턴: 충돌 학생을 임시 번호로 이동
                            String tempNum = String.valueOf(tempNumber--);
                            conflictStudent.setStdNo(tempNum);
                            conflictStudent.setUpdateDt(now);
                            conflictStudent.setUpdateMemoid(ao.getMember().getOid());
                            studentMapper.updateByOid(conflictStudent);

                            tempNumberMap.put(conflictName, tempNum);
                            log.info("🔄 임시 번호 이동: {} → {}번 (임시)", conflictName, tempNum);
                        }
                    }
                }
            }
        }

        // 2단계: 정상 처리 (이제 충돌이 해결됨)
        for (StudentSaveReq studentSaveReq : request.getList()) {
            School school = schoolMapper.selectByOid(studentSaveReq.getSchoolOid())
                .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

            // 학교 구분 유효성 체크
            boolean subValid = validateSchoolSub(school, studentSaveReq);
            if (!subValid) {
                throw new CommonException(ExceptionCode.SCHOOL_SUB_NOT_CONTAINS);
            }

            Student entity = studentSaveReq.toEntity();

            // 1. 학년, 반, 이름으로 조회 (덮어쓰기 우선)
            List<Student> existingStudentsByName = studentMapper.selectByAcademicInfoAndName(
                entity);
            existingStudentsByName = existingStudentsByName.stream()
                .filter(student -> !"Y".equals(student.getTransferedYn())).toList();

            if (!existingStudentsByName.isEmpty()) {
                // 기존 학생 업데이트
                Student existingStudent = existingStudentsByName.get(0);
                entity.setOid(existingStudent.getOid());

                int result = studentMapper.updateByOid(entity);
                if (result < 1) {
                    throw new CommonException(ExceptionCode.STUDENT_INSERT_ERROR,
                        HttpStatus.INTERNAL_SERVER_ERROR);
                }

                log.info("✅ 학생 정보 업데이트: {} → {}번", entity.getName(), entity.getStdNo());
            } else {
                // 2. 학년, 반, 번호로 조회
                List<Student> existingStudentsByNumber = studentMapper.selectByAcademicInfo(entity);
                existingStudentsByNumber = existingStudentsByNumber.stream()
                    .filter(student -> !"Y".equals(student.getTransferedYn())).toList();

                if (!existingStudentsByNumber.isEmpty()) {
                    Student existingStudent = existingStudentsByNumber.get(0);

                    if (!existingStudent.getName().equals(entity.getName())) {
                        // 다른 이름: 전출 후 신규 등록
                        existingStudent.setTransferedYn("Y");
                        existingStudent.setTransferedDt(todayDate);
                        existingStudent.setUpdateDt(now);
                        existingStudent.setUpdateMemoid(ao.getMember().getOid());
                        studentMapper.updateTransfer(existingStudent);

                        int result = studentMapper.insertStudent(entity);
                        if (result < 1) {
                            throw new CommonException(ExceptionCode.STUDENT_INSERT_ERROR,
                                HttpStatus.INTERNAL_SERVER_ERROR);
                        }

                        log.info("✅ 기존 학생 전출 후 신규 등록: {} → {}", existingStudent.getName(),
                            entity.getName());
                    } else {
                        // 같은 이름: 업데이트
                        entity.setOid(existingStudent.getOid());
                        int result = studentMapper.updateByOid(entity);
                        if (result < 1) {
                            throw new CommonException(ExceptionCode.STUDENT_INSERT_ERROR,
                                HttpStatus.INTERNAL_SERVER_ERROR);
                        }
                    }
                } else {
                    // 3. 완전 신규
                    int result = studentMapper.insertStudent(entity);
                    if (result < 1) {
                        throw new CommonException(ExceptionCode.STUDENT_INSERT_ERROR,
                            HttpStatus.INTERNAL_SERVER_ERROR);
                    }

                    log.info("✅ 신규 학생 등록: {}", entity.getName());
                }
            }

            response.add(
                StudentSaveRes.builder().oid(entity.getOid()).stdNo(entity.getStdNo()).build());
        }

        return response;
    }

    // 일반 처리 (교환 패턴이 없는 경우)
    private List<StudentSaveRes> processStudentsNormally(StudentSaveReqWrapper request) {
        List<StudentSaveRes> response = new ArrayList<>();
        String todayDate = DateUtils.getTodayAsYYYYMMDD2();
        LocalDateTime now = LocalDateTime.now().withNano(0);
        AuthenticationObject ao = authUtils.getPrincipal();

        for (StudentSaveReq studentSaveReq : request.getList()) {
            School school = schoolMapper.selectByOid(studentSaveReq.getSchoolOid())
                .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

            // 학교 구분 유효성 체크
            boolean subValid = validateSchoolSub(school, studentSaveReq);
            if (!subValid) {
                throw new CommonException(ExceptionCode.SCHOOL_SUB_NOT_CONTAINS);
            }

            Student entity = studentSaveReq.toEntity();

            // 기존 로직과 동일
            List<Student> existingStudentsByName = studentMapper.selectByAcademicInfoAndName(
                entity);
            existingStudentsByName = existingStudentsByName.stream()
                .filter(student -> !"Y".equals(student.getTransferedYn())).toList();

            if (!existingStudentsByName.isEmpty()) {
                Student existingStudent = existingStudentsByName.get(0);

                if (!existingStudent.getStdNo().equals(entity.getStdNo())) {
                    // 번호 변경 시 충돌 처리 (기존 로직)
                    handleNumberChangeConflicts(existingStudent, entity, todayDate, now, ao);
                }

                entity.setOid(existingStudent.getOid());
                int result = studentMapper.updateByOid(entity);
                if (result < 1) {
                    throw new CommonException(ExceptionCode.STUDENT_INSERT_ERROR,
                        HttpStatus.INTERNAL_SERVER_ERROR);
                }
            } else {
                List<Student> existingStudentsByNumber = studentMapper.selectByAcademicInfo(entity);
                existingStudentsByNumber = existingStudentsByNumber.stream()
                    .filter(student -> !"Y".equals(student.getTransferedYn())).toList();

                if (!existingStudentsByNumber.isEmpty()) {
                    Student existingStudent = existingStudentsByNumber.get(0);

                    if (!existingStudent.getName().equals(entity.getName())) {
                        existingStudent.setTransferedYn("Y");
                        existingStudent.setTransferedDt(todayDate);
                        existingStudent.setUpdateDt(now);
                        existingStudent.setUpdateMemoid(ao.getMember().getOid());
                        studentMapper.updateTransfer(existingStudent);

                        int result = studentMapper.insertStudent(entity);
                        if (result < 1) {
                            throw new CommonException(ExceptionCode.STUDENT_INSERT_ERROR,
                                HttpStatus.INTERNAL_SERVER_ERROR);
                        }
                    } else {
                        entity.setOid(existingStudent.getOid());
                        int result = studentMapper.updateByOid(entity);
                        if (result < 1) {
                            throw new CommonException(ExceptionCode.STUDENT_INSERT_ERROR,
                                HttpStatus.INTERNAL_SERVER_ERROR);
                        }
                    }
                } else {
                    int result = studentMapper.insertStudent(entity);
                    if (result < 1) {
                        throw new CommonException(ExceptionCode.STUDENT_INSERT_ERROR,
                            HttpStatus.INTERNAL_SERVER_ERROR);
                    }
                }
            }

            response.add(
                StudentSaveRes.builder().oid(entity.getOid()).stdNo(entity.getStdNo()).build());
        }

        return response;
    }

    // 학교 구분 유효성 검증
    private boolean validateSchoolSub(School school, StudentSaveReq studentSaveReq) {
        String schoolType = school.getType();

        if (schoolType.equals("A")) {
            String[] schoolSubList = school.getSchoolSub().split(",");
            for (String sub : schoolSubList) {
                if (sub.equals(studentSaveReq.getSchoolSub().name())) {
                    return true;
                }
            }
        } else {
            if (schoolType.equals(studentSaveReq.getSchoolSub().name())) {
                return true;
            }
        }
        return false;
    }

    // 번호 변경 시 충돌 처리
    private void handleNumberChangeConflicts(Student existingStudent, Student entity,
        String todayDate, LocalDateTime now, AuthenticationObject ao) {

        log.info("🔄 번호 이동 감지: {}학년 {}반 '{}' 학생이 {}번에서 {}번으로 이동",
            entity.getGrade(), entity.getClassName(), entity.getName(),
            existingStudent.getStdNo(), entity.getStdNo());

        // 새 번호에 다른 학생이 있는지 확인
        Student tempStudentNew = Student.builder()
            .year(entity.getYear())
            .grade(entity.getGrade())
            .className(entity.getClassName())
            .stdNo(entity.getStdNo())
            .schoolOid(entity.getSchoolOid())
            .schoolSub(entity.getSchoolSub())
            .build();

        List<Student> studentsAtNewPosition = studentMapper.selectByAcademicInfo(tempStudentNew);
        studentsAtNewPosition = studentsAtNewPosition.stream()
            .filter(s -> !"Y".equals(s.getTransferedYn()) && !s.getOid()
                .equals(existingStudent.getOid()))
            .toList();

        // 새 번호에 다른 학생이 있으면 전출 처리
        for (Student studentAtNewPosition : studentsAtNewPosition) {
            log.info("🔄 새 번호에 다른 학생 발견: {}학년 {}반 {}번 (기존: '{}', 신규: '{}') - 기존 학생 전출 처리",
                entity.getGrade(), entity.getClassName(), entity.getStdNo(),
                studentAtNewPosition.getName(), entity.getName());

            studentAtNewPosition.setTransferedYn("Y");
            studentAtNewPosition.setTransferedDt(todayDate);
            studentAtNewPosition.setUpdateDt(now);
            studentAtNewPosition.setUpdateMemoid(ao.getMember().getOid());
            studentMapper.updateTransfer(studentAtNewPosition);

            log.info("✅ 새 번호의 기존 학생 전출 처리 완료: {}학년 {}반 {}번 {}",
                studentAtNewPosition.getGrade(), studentAtNewPosition.getClassName(),
                studentAtNewPosition.getStdNo(), studentAtNewPosition.getName());
        }
    }

    // 배치 내 학년, 반, 번호 중복 체크
    private void validateNoDuplicateNumbersInBatch(List<StudentSaveReq> studentList) {
        Map<String, List<Integer>> numberMap = new HashMap<>();

        for (int i = 0; i < studentList.size(); i++) {
            StudentSaveReq student = studentList.get(i);
            String key =
                student.getYear() + "-" + student.getGrade() + "-" + student.getClassName() + "-"
                    + student.getStdNo();
            numberMap.computeIfAbsent(key, k -> new ArrayList<>())
                .add(i + 1); // 1-based index for user display
        }

        // 중복된 항목이 있는지 확인
        for (Map.Entry<String, List<Integer>> entry : numberMap.entrySet()) {
            if (entry.getValue().size() > 1) {
                String[] keyParts = entry.getKey().split("-");
                String positions = entry.getValue().toString();
                throw new CommonException(
                    "업로드 데이터 " + positions + "번째 행에서 " + keyParts[0] + "학년도 " + keyParts[1] + "학년 "
                        + keyParts[2] + "반 " + keyParts[3] + "번 학생이 중복되어 있습니다.",
                    HttpStatus.BAD_REQUEST);
            }
        }
    }

    // 건상 상태 / 주의사항 수정
    public void modifyHealth(StudentHealthModifyReq request) {

        Student student = studentMapper.selectByOid(request.getStudentOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.STUDENT_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(student.getSchoolOid());

        studentMapper.updateStudentHealth(request);
    }

    // 전출/취소
    public List<Student> modifyTransfer(List<StudentTransferReq> request) {
        List<Student> response = new ArrayList<>();

        List<Student> studentList = studentMapper.selectByOidList(
            request.stream().map(StudentTransferReq::getStudentOid).toList());

        List<Integer> schOidList = studentList.stream().map(Student::getSchoolOid).distinct()
            .toList();

        for (Integer schOid : schOidList) {
            authUtils.isSchoolMemberBySchoolOid(schOid);
        }

        if (studentList.size() != request.size()) {
            throw new CommonException(ExceptionCode.STUDENT_NOT_FOUND);
        }

        Map<Integer, YN> reqMap = request.stream().collect(
            Collectors.toMap(StudentTransferReq::getStudentOid,
                StudentTransferReq::getTransferedYn));

        String todayDate = DateUtils.getTodayAsYYYYMMDD2();
        LocalDateTime now = LocalDateTime.now().withNano(0);

        AuthenticationObject ao = authUtils.getPrincipal();

        for (Student student : studentList) {

            student.setUpdateDt(now);
            student.setUpdateMemoid(ao.getMember().getOid());

            YN transferedYn = reqMap.get(student.getOid());

            // 전출 취소하는 경우 번호 중복 체크
            if (transferedYn == YN.N) {
                // 임시 Student 객체 생성 (oid 없이)
                Student tempStudent = Student.builder().year(student.getYear())
                    .grade(student.getGrade()).className(student.getClassName())
                    .stdNo(student.getStdNo()).schoolOid(student.getSchoolOid())
                    .schoolSub(student.getSchoolSub()).build();

                // 학년, 반, 번호로 중복 체크 (전출되지 않은 학생만)
                List<Student> duplicateStudents = studentMapper.selectByAcademicInfo(tempStudent);
                duplicateStudents = duplicateStudents.stream()
                    .filter(s -> !"Y".equals(s.getTransferedYn())).toList();

                if (!duplicateStudents.isEmpty()) {
                    throw new CommonException(
                        student.getYear() + "학년도 " + student.getGrade() + "학년 "
                            + student.getClassName() + "반 " + student.getStdNo()
                            + "번 학생이 이미 존재하여 전출 취소할 수 없습니다.", HttpStatus.BAD_REQUEST);
                }

                // 취소면 날짜 삭제
                student.setTransferedDt(null);
            } else {
                // 전출이면, 날짜 기록
                student.setTransferedDt(todayDate);
            }

            student.setTransferedYn(transferedYn.name()); // transferedYn 설정

            studentMapper.updateTransfer(student);

            response.add(student);
        }

        return response;
    }

    // 정보 수정
    public List<Student> modifyStudent(List<StudentModifyReq> request) {

        if (request == null || request.isEmpty()) {
            return new ArrayList<>();
        }

        long startTime = System.currentTimeMillis();
        log.info("🚀 학생 정보 수정 시작 - 총 {}명", request.size());

        // 🚀 성능 최적화: 배치 크기 제한 (20개씩 처리 - 대용량 데이터 안정성)
        final int BATCH_SIZE = 20;
        List<Student> allResults = new ArrayList<>();

        for (int i = 0; i < request.size(); i += BATCH_SIZE) {
            int endIndex = Math.min(i + BATCH_SIZE, request.size());
            List<StudentModifyReq> batch = request.subList(i, endIndex);

            long batchStartTime = System.currentTimeMillis();
            List<Student> batchResults = modifyStudentBatch(batch);
            long batchEndTime = System.currentTimeMillis();

            log.info("📊 배치 {}/{} 완료 - {}명 처리, {}ms 소요",
                (i / BATCH_SIZE) + 1,
                (request.size() + BATCH_SIZE - 1) / BATCH_SIZE,
                batch.size(),
                batchEndTime - batchStartTime
            );

            allResults.addAll(batchResults);
        }

        long endTime = System.currentTimeMillis();
        log.info("✅ 학생 정보 수정 완료 - 총 {}명, {}ms 소요", request.size(), endTime - startTime);

        return allResults;
    }

    /**
     * 🚀 최적화된 배치 학생 수정 메서드 N+1 쿼리 문제 해결 및 메모리 기반 중복 체크
     */
    @Transactional(timeout = 300) // 5분 타임아웃
    public List<Student> modifyStudentBatch(List<StudentModifyReq> request) {

        long batchStartTime = System.currentTimeMillis();

        // 1. 🚀 배치로 모든 학생 조회 (N+1 해결)
        List<Integer> studentOids = request.stream()
            .map(StudentModifyReq::getStudentOid)
            .collect(Collectors.toList());

        long queryStartTime = System.currentTimeMillis();
        List<Student> existingStudents = studentMapper.selectByOids(studentOids);
        long queryEndTime = System.currentTimeMillis();

        log.debug("🔍 배치 학생 조회 완료 - {}명, {}ms", studentOids.size(), queryEndTime - queryStartTime);

        if (existingStudents.size() != request.size()) {
            throw new CommonException(ExceptionCode.STUDENT_NOT_FOUND);
        }

        List<Integer> schOidList = existingStudents.stream().map(Student::getSchoolOid).distinct()
            .toList();

        for (int schOid : schOidList) {
            authUtils.isSchoolMemberBySchoolOid(schOid);
        }

        // OID를 키로 하는 Map 생성 (빠른 조회)
        Map<Integer, Student> studentMap = existingStudents.stream()
            .collect(Collectors.toMap(Student::getOid, Function.identity()));

        // 2. 🚀 학생 정보 업데이트 (메모리에서 처리)
        List<Student> updatedStudents = new ArrayList<>();

        for (StudentModifyReq req : request) {
            Student student = studentMap.get(req.getStudentOid());
            if (student == null) {
                throw new CommonException(ExceptionCode.STUDENT_NOT_FOUND);
            }

            // 정보 업데이트
            student.setStdidfyNo(req.getStdidfyNo());
            student.setGrade(req.getGrade());
            student.setClassName(req.getClassName());
            student.setStdNo(req.getStdNo());
            student.setName(req.getName());
            student.setGender(req.getGender().name());
            student.setSpecialYn(req.getSpecialYn().name());
            student.setTocareYn(req.getTocareYn().name());
            student.setHealthMemo(req.getHealthMemo());
            student.setCaution(req.getCaution());

            updatedStudents.add(student);
        }

        // 3. 🚀 메모리 기반 중복 체크 (DB 조회 최소화)
        validateDuplicatesInMemory(updatedStudents);

        // 4. 🚀 배치 업데이트 (개별 업데이트 대신)
        if (!updatedStudents.isEmpty()) {
            // 개별 업데이트 (MyBatis 배치 업데이트가 복잡한 경우)
            for (Student student : updatedStudents) {
                studentMapper.updateByOid(student);
            }
        }

        return updatedStudents;
    }

    /**
     * 🚀 메모리 기반 중복 체크 (성능 최적화)
     */
    private void validateDuplicatesInMemory(List<Student> students) {
        if (students.isEmpty()) {
            return;
        }

        // 🚀 최적화: 개별 중복 체크 (전체 조회 대신)
        Student firstStudent = students.get(0);
        Integer schoolOid = firstStudent.getSchoolOid();
        String schoolSub = firstStudent.getSchoolSub();
        String year = firstStudent.getYear();

        // 🚀 최적화: 개별 중복 체크 (DB 쿼리 최소화)
        for (Student student : students) {
            // 해당 학급의 특정 학생만 조회 (전체 조회 대신)
            List<Student> existingStudents = studentMapper.selectByAcademicInfo(
                Student.builder()
                    .schoolOid(schoolOid)
                    .schoolSub(schoolSub)
                    .year(year)
                    .grade(student.getGrade())
                    .className(student.getClassName())
                    .stdNo(student.getStdNo())
                    .build()
            );

            // 중복 체크 (자기 자신이 아닌 경우만)
            for (Student existing : existingStudents) {
                if (!Objects.equals(existing.getOid(), student.getOid()) &&
                    !"Y".equals(existing.getTransferedYn())) {
                    throw new CommonException(
                        student.getYear() + "학년도 " + student.getGrade() + "학년 " +
                            student.getClassName() + "반 " + student.getStdNo() + "번 학생이 이미 존재합니다.",
                        HttpStatus.BAD_REQUEST
                    );
                }
            }
        }

        // 업데이트할 학생들 간의 중복도 체크
        Set<String> updateKeys = new HashSet<>();
        for (Student student : students) {
            String key =
                student.getGrade() + "_" + student.getClassName() + "_" + student.getStdNo();
            if (!updateKeys.add(key)) {
                throw new CommonException(
                    "수정 요청 중 중복된 학년/반/번호가 있습니다: " + student.getGrade() + "학년 " +
                        student.getClassName() + "반 " + student.getStdNo() + "번",
                    HttpStatus.BAD_REQUEST
                );
            }
        }
    }

    // 엑셀로 데이터 추가
    @Transactional
    public List<Student> addStudentAsFile(StudentExcelReq request) throws IOException {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        if (request.getType() != StudentExcelType.BASE_GRADE) {
            if (request.getFile() == null) {
                throw new CommonException(ExceptionCode.STUDENT_FILE_MISS);
            }
        } else {
            if (request.getFileList() == null || request.getFileList().isEmpty()) {
                throw new CommonException(ExceptionCode.STUDENT_FILE_MISS);
            }

            if (request.getGradeList() == null || request.getGradeList().isEmpty()) {
                throw new CommonException("학년 정보가 누락되었습니다.", HttpStatus.BAD_REQUEST);
            }

            if (request.getGradeList().size() != request.getFileList().size()) {
                throw new CommonException("학년별 파일 내용을 확인해주세요.", HttpStatus.BAD_REQUEST);
            }
        }

        // 양식 체크

        List<Student> studentList = new ArrayList<>();

        List<MultipartFile> fileList;

        if (request.getType() == StudentExcelType.BASE_GRADE) {
            fileList = request.getFileList();
        } else {
            fileList = List.of(request.getFile());
        }

        for (int i = 0; i < fileList.size(); i++) {

            MultipartFile file = fileList.get(i);
            String fileGrade =
                request.getGradeList() == null ? null : request.getGradeList().get(i);

            byte[] bytes = file.getBytes();

            Workbook workbook = new XSSFWorkbook(new ByteArrayInputStream(bytes));

//            InputStream is = file.getInputStream();
//
//            Workbook workbook = new XSSFWorkbook(is);

            Sheet sheet = workbook.getSheetAt(0);

            Map<String, Integer> headerIndexMap = checkTemplateAndCreateHeaderMap(sheet,
                request.getType(), file.getOriginalFilename());

            for (int rowIndex = 1; rowIndex <= sheet.getLastRowNum(); rowIndex++) {
                Row row = sheet.getRow(rowIndex);
                if (row == null) {
                    continue;
                }

                // 헤더명 기준으로 데이터 추출
                String grade;
                if (request.getType() == StudentExcelType.BASE_GRADE) {
                    // 🔄 학년별 업로드: 엑셀에 학년 컬럼이 있으면 우선 사용, 없으면 파일명 기반 학년 사용
                    String excelGrade = getStringValueByHeader(row, headerIndexMap, "학년");
                    grade =
                        !StringProcessingUtils.isBlankOrNull(excelGrade) ? excelGrade : fileGrade;
                } else {
                    // 일반 업로드: 엑셀의 학년 컬럼 사용
                    grade = getStringValueByHeader(row, headerIndexMap, "학년");
                }

                String className = getStringValueByHeader(row, headerIndexMap, "반");
                String stdNo = getStringValueByHeader(row, headerIndexMap, "번호");
                String name = getStringValueByHeader(row, headerIndexMap, "성명");
                String gender = getStringValueByHeader(row, headerIndexMap, "성별");
                // 🔄 개인번호: "학생개인번호" 또는 "유아개인번호" 중 사용 가능한 것 사용
                String stdidfyNo = getPersonalNumberByHeader(row, headerIndexMap);

                // 요보호 (컬럼이 있으면 사용, 없으면 기본값)
                String tocareYn;
                if (request.getType() == StudentExcelType.CARE) {
                    tocareYn = "Y";
                } else if (headerIndexMap.containsKey("요보호")) {
                    tocareYn = getStringValueByHeader(row, headerIndexMap, "요보호");
                    log.debug("🔍 [{}행] 요보호 컬럼 값 읽기: '{}'", rowIndex, tocareYn);
                } else {
                    tocareYn = null; // 기본값
                    log.debug("🔍 [{}행] 요보호 컬럼 없음, 기본값 사용: 'N'", rowIndex);
                }

                // 특수반 (컬럼이 있으면 사용, 없으면 기본값)
                String specialYn;
                if (request.getType() == StudentExcelType.SPECIAL) {
                    specialYn = "Y";
                } else if (headerIndexMap.containsKey("특수반")) {
                    specialYn = getStringValueByHeader(row, headerIndexMap, "특수반");
                    log.debug("🔍 [{}행] 특수반 컬럼 값 읽기: '{}'", rowIndex, specialYn);
                } else {
                    specialYn = null; // 기본값
                    log.debug("🔍 [{}행] 특수반 컬럼 없음, 기본값 사용: 'N'", rowIndex);
                }

                // 건강상태
                String healthMemo = getStringValueByHeader(row, headerIndexMap, "건강상태");

                // 주의사항
                String caution = getStringValueByHeader(row, headerIndexMap, "주의사항");

                // 빈 행 체크 - 필수 컬럼들이 모두 비어있으면 건너뛰기
                boolean allEmpty;
                if (request.getType() == StudentExcelType.BASE_GRADE) {
                    // 학년별등록: 학년 제외하고 체크
                    allEmpty = Stream.of(className, stdNo, name, gender)
                        .allMatch(StringProcessingUtils::isBlankOrNull);
                } else {
                    // 일괄등록, 요보호, 특수반: 학년 포함하여 체크
                    allEmpty = Stream.of(grade, className, stdNo, name, gender)
                        .allMatch(StringProcessingUtils::isBlankOrNull);
                }

                if (allEmpty) {
                    break;
                }

                // 입력값 validation

                if (StringProcessingUtils.isBlankOrNull(grade)) {
                    if (request.getType() == StudentExcelType.BASE_GRADE) {
                        // 🔄 학년별 업로드에서 학년이 없으면 파일명 기반 학년 사용
                        grade = fileGrade;
                        if (StringProcessingUtils.isBlankOrNull(grade)) {
                            throw new CommonException(
                                MessageUtils.noneExcelFieldMessage(rowIndex, "학년")
                                    + " (파일명 기반 학년도 없음)",
                                HttpStatus.BAD_REQUEST);
                        }
                    } else {
                        throw new CommonException(
                            MessageUtils.noneExcelFieldMessage(rowIndex, "학년"),
                            HttpStatus.BAD_REQUEST);
                    }
                }

                String startMessage = "";

                if (request.getType() == StudentExcelType.BASE_GRADE) {
                    startMessage = fileGrade + "학년 ";
                }

                if (StringProcessingUtils.isBlankOrNull(className)) {
                    throw new CommonException(
                        startMessage + MessageUtils.noneExcelFieldMessage(rowIndex, "반"),
                        HttpStatus.BAD_REQUEST);
                }

                if (StringProcessingUtils.isBlankOrNull(stdNo)) {
                    throw new CommonException(
                        startMessage + MessageUtils.noneExcelFieldMessage(rowIndex, "번호"),
                        HttpStatus.BAD_REQUEST);
                }

                if (StringProcessingUtils.isBlankOrNull(name)) {
                    throw new CommonException(
                        startMessage + MessageUtils.noneExcelFieldMessage(rowIndex, "이름"),
                        HttpStatus.BAD_REQUEST);
                }

                if (StringProcessingUtils.isBlankOrNull(gender)) {
                    throw new CommonException(
                        startMessage + MessageUtils.noneExcelFieldMessage(rowIndex, "성별"),
                        HttpStatus.BAD_REQUEST);
                }

                // 🔄 특수반 값 정규화 및 검증 (컬럼이 있을 때만)
                if (headerIndexMap.containsKey("특수반") && !StringProcessingUtils.isBlankOrNull(
                    specialYn)) {
                    String originalSpecialYn = specialYn;
                    specialYn = normalizeYnValue(specialYn, "특수반", rowIndex, startMessage);
                    log.debug("🔍 [{}행] 특수반 정규화: '{}' → '{}'", rowIndex, originalSpecialYn,
                        specialYn);
                } else if (!headerIndexMap.containsKey("특수반")) {
                    specialYn = null; // 컬럼이 없으면 기본값
                } else if (StringProcessingUtils.isBlankOrNull(specialYn)) {
                    specialYn = null; // 빈 값이면 N
                    log.debug("🔍 [{}행] 특수반 빈 값 처리: 'N'", rowIndex);
                }

                // 🔄 요보호 값 정규화 및 검증 (컬럼이 있을 때만)
                if (headerIndexMap.containsKey("요보호") && !StringProcessingUtils.isBlankOrNull(
                    tocareYn)) {
                    String originalTocareYn = tocareYn;
                    tocareYn = normalizeYnValue(tocareYn, "요보호", rowIndex, startMessage);
                    log.debug("🔍 [{}행] 요보호 정규화: '{}' → '{}'", rowIndex, originalTocareYn, tocareYn);
                } else if (!headerIndexMap.containsKey("요보호")) {
                    tocareYn = null; // 컬럼이 없으면 기본값
                } else if (StringProcessingUtils.isBlankOrNull(tocareYn)) {
                    tocareYn = null; // 빈 값이면 N
                    log.debug("🔍 [{}행] 요보호 빈 값 처리: 'N'", rowIndex);
                }

                if (!gender.equals("남") && !gender.equals("남성") && !gender.equals("남자")
                    && !gender.equals("여") && !gender.equals("여성") && !gender.equals("여자")) {
                    throw new CommonException(MessageUtils.notValidExcelFieldMessage(rowIndex, "성별")
                        + "\n('남', '남성', '남자' 또는 '여', '여성', '여자'만 가능합니다.)", HttpStatus.BAD_REQUEST);
                }

                // 🔄 요보호, 특수반 값 최종 처리 (정규화된 값 사용)
                String finalTocareYn = (request.getType() == StudentExcelType.CARE) ? "Y" :
                    tocareYn;
                String finalSpecialYn = (request.getType() == StudentExcelType.SPECIAL) ? "Y" :
                    specialYn;

                Student student = Student.builder().stdidfyNo(stdidfyNo)
                    .grade(grade) // 🔄 이미 위에서 처리된 grade 값 사용
                    .year(request.getYear()).schoolOid(request.getSchoolOid())
                    .schoolSub(request.getSchoolSub().name()).className(className).stdNo(stdNo)
                    .name(name).gender(
                        gender.equals("남") || gender.equals("남성") || gender.equals("남자") ? "M"
                            : "F").tocareYn(finalTocareYn).specialYn(finalSpecialYn)
                    .healthMemo(healthMemo).caution(caution).transferedYn("N").transferedDt(null)
                    .build();

                studentList.add(student);

                // ... 이후 처리 로직 (객체 생성, 리스트 추가 등)
            }


        }

        // 🔄 스마트 중복 검증 수행 (성능 최적화)
        long validationStartTime = System.currentTimeMillis();
        performOptimizedDuplicateValidation(studentList, request);
        long validationTime = System.currentTimeMillis() - validationStartTime;
        log.info("⚡ 중복 검증 완료 - {}ms, 대상: {}명", validationTime, studentList.size());

        // 🔄 학년-반-번호 순으로 정렬 (미리보기 데이터 정렬)
        studentList.sort(Comparator
            .comparing(Student::getGrade, Comparator.nullsLast(Comparator.naturalOrder()))
            .thenComparing(Student::getClassName, Comparator.nullsLast(Comparator.naturalOrder()))
            .thenComparing(student -> {
                // 번호를 숫자로 변환하여 정렬 (문자열 정렬 대신)
                try {
                    return Integer.parseInt(student.getStdNo());
                } catch (NumberFormatException e) {
                    return Integer.MAX_VALUE; // 숫자가 아닌 경우 마지막에 배치
                }
            }));

        // 학생 데이터 저장
//        for (Student s : studentList) {
//            studentMapper.insertStudent(s);
//        }

        return studentList;
    }

    // 🔄 Y/N 값 정규화 헬퍼 메소드 (다양한 입력 형태를 Y/N으로 변환)
    private String normalizeYnValue(String value, String fieldName, int rowIndex,
        String startMessage) {
        if (StringProcessingUtils.isBlankOrNull(value)) {
            return "N";
        }

        String trimmedValue = value.trim();

        // 빈 값 처리
        if (trimmedValue.isEmpty()) {
            return "N";
        }

        // Y 값으로 인식되는 패턴들
        if (trimmedValue.equals("해당") ||
            trimmedValue.equalsIgnoreCase("Y") ||
            trimmedValue.equalsIgnoreCase("YES") ||
            trimmedValue.equals("1") ||
            trimmedValue.equals("○") ||
            trimmedValue.equals("O") ||
            trimmedValue.equalsIgnoreCase("true")) {
            return "Y";
        }

        // N 값으로 인식되는 패턴들
        if (trimmedValue.equals("미해당") ||
            trimmedValue.equalsIgnoreCase("N") ||
            trimmedValue.equalsIgnoreCase("NO") ||
            trimmedValue.equals("0") ||
            trimmedValue.equals("×") ||
            trimmedValue.equals("X") ||
            trimmedValue.equalsIgnoreCase("false")) {
            return "N";
        }

        // 인식되지 않는 값인 경우 에러
        throw new CommonException(
            startMessage + MessageUtils.notValidExcelFieldMessage(rowIndex, fieldName)
                + "\n(허용값: '해당', 'Y', '1', '○', 'O' 또는 '미해당', 'N', '0', '×', 'X', 공백)",
            HttpStatus.BAD_REQUEST);
    }

    // 엑셀 양식 체크 - 컬럼 기반으로 등록 유형 자동 판별 및 헤더 매핑 생성
    private Map<String, Integer> checkTemplateAndCreateHeaderMap(Sheet sheet, StudentExcelType type,
        String fileName) {

        Row row = sheet.getRow(0);

        // 첫 번째 행이 없는 경우 예외 처리
        if (row == null) {
            log.error("❌ 첫 번째 행이 null - 파일명: {}", fileName);
            throw new CommonException("엑셀 파일의 첫 번째 행(헤더)이 없습니다.", HttpStatus.BAD_REQUEST);
        }

        log.info("🔍 첫 번째 행 정보 - LastCellNum: {}, PhysicalNumberOfCells: {}",
            row.getLastCellNum(), row.getPhysicalNumberOfCells());

        // 첫 번째 행의 모든 컬럼을 읽어서 헤더 목록 생성 및 매핑
        List<String> actualHeaders = new ArrayList<>();
        Map<String, Integer> headerIndexMap = new HashMap<>();

        // 더 안전한 방법으로 셀 개수 확인
        int maxCells = Math.max(row.getLastCellNum(), 20); // 최소 20개 셀까지 확인

        for (int i = 0; i < maxCells; i++) {
            String cellValue = ExcelUtils.getStringCellValue(row.getCell(i));
            log.debug("🔍 셀 [{}] 원본 값: '{}'", i, cellValue);

            if (cellValue != null && !cellValue.trim().isEmpty()) {
                String headerName = cellValue.trim().replaceAll("\\s+", ""); // 모든 공백 제거
                String originalHeaderName = cellValue.trim();
                actualHeaders.add(headerName);
                headerIndexMap.put(headerName, i);
                log.info("🔍 헤더 매핑: '{}' (원본: '{}') → 컬럼 {}", headerName, originalHeaderName, i);
            } else if (i < row.getLastCellNum()) {
                log.debug("🔍 셀 [{}] 빈 값 또는 null", i);
            }
        }

        log.info("🔍 감지된 헤더 목록: {}", actualHeaders);
        log.info("🔍 요보호 컬럼 존재: {}, 특수반 컬럼 존재: {}",
            headerIndexMap.containsKey("요보호"), headerIndexMap.containsKey("특수반"));
        log.info("🔍 학생개인번호 컬럼 존재: {}, 유아개인번호 컬럼 존재: {}",
            headerIndexMap.containsKey("학생개인번호"), headerIndexMap.containsKey("유아개인번호"));
        log.info("🔍 전체 헤더 매핑: {}", headerIndexMap);

        // 헤더가 비어있는 경우 예외 처리
        if (actualHeaders.isEmpty()) {
            String requiredColumnsMessage = getRequiredColumnsMessage(type);
            log.error("❌ 헤더가 완전히 비어있음 - 업로드 타입: {}, 파일명: {}", type, fileName);
            throw new CommonException(
                "파일명: " + fileName + "\n첫 번째 행에 필수 컬럼명이 없습니다.\n[" + requiredColumnsMessage
                    + "]\n\n 문제가 계속 발생한다면, 파일을 '다른 이름으로 저장' 후 재 등록 해주세요.", HttpStatus.BAD_REQUEST);
        }

        // 중복 헤더 검증
        Set<String> uniqueHeaders = new HashSet<>(actualHeaders);
        if (uniqueHeaders.size() != actualHeaders.size()) {
            // 중복된 컬럼명 찾기
            List<String> duplicates = actualHeaders.stream()
                .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()))
                .entrySet().stream()
                .filter(entry -> entry.getValue() > 1)
                .map(Map.Entry::getKey)
                .collect(Collectors.toList());

            throw new CommonException(
                String.format("파일명: %s\n엑셀 파일에 중복된 컬럼명이 있습니다: %s\n각 컬럼명은 한 번씩만 사용해주세요.",
                    fileName, String.join(", ", duplicates)),
                HttpStatus.BAD_REQUEST);
        }

        // 1. 학년별 업로드(BASE_GRADE) 타입인 경우 특별 검증
        boolean hasGradeColumn = actualHeaders.contains("학년");
        boolean hasCareColumn = actualHeaders.contains("요보호");
        boolean hasSpecialColumn = actualHeaders.contains("특수반");

        if (type == StudentExcelType.BASE_GRADE) {
            // 🔄 학년별 업로드에서 학년, 요보호, 특수반 컬럼 모두 허용 (유연한 처리)
            // 학년 컬럼이 있으면 엑셀의 학년 데이터를 우선 사용하고, 없으면 파일명 기반 학년을 사용
            // 요보호, 특수반 컬럼이 있으면 사용하고, 없으면 기본값 사용

            // 학년별등록 양식 검증 (모든 컬럼이 선택사항)
            List<String> requiredHeaders = List.of("반", "번호", "성명", "성별");
            List<String> optionalHeaders = List.of("학년", "요보호", "특수반", "건강상태", "주의사항", "학생개인번호",
                "유아개인번호");
            // 🔄 개인번호는 "학생개인번호" 또는 "유아개인번호" 중 하나만 있으면 됨
            List<String> personalNumberOptions = List.of("학생개인번호", "유아개인번호");
            validateHeadersWithPersonalNumber(actualHeaders, requiredHeaders, optionalHeaders,
                personalNumberOptions, "학년별등록", fileName);
            return headerIndexMap;
        }

        // 2. 학년 컬럼이 없는 경우 (BASE_GRADE가 아닌 경우)
        if (!hasGradeColumn) {
            throw new CommonException("파일명: " + fileName + "\n학년 컬럼이 없습니다. 일괄등록은 학년 컬럼이 필요합니다.",
                HttpStatus.BAD_REQUEST);
        }

        // 3. 전체 학년 등록(BASE_ALL) 타입인 경우 특별 검증
        if (type == StudentExcelType.BASE_ALL) {
            // 🔄 학년별과 동일한 양식 사용: 요보호, 특수반 컬럼 체크 제거
            List<String> requiredAllHeaders = List.of("학년", "반", "번호", "성명", "성별");
            List<String> optionalAllHeaders = List.of("건강상태", "주의사항", "요보호", "특수반", "학생개인번호",
                "유아개인번호");
            List<String> personalNumberOptions = List.of("학생개인번호", "유아개인번호");
            validateHeadersWithPersonalNumber(actualHeaders, requiredAllHeaders, optionalAllHeaders,
                personalNumberOptions, "일괄등록", fileName);
            return headerIndexMap;
        }

        // 4. 요보호, 특수반 컬럼이 모두 있으면 일괄등록 (type이 명시되지 않은 경우)
        if (hasCareColumn && hasSpecialColumn) {
            List<String> requiredAllHeaders = List.of("학년", "반", "번호", "성명", "성별", "요보호", "특수반");
            List<String> optionalAllHeaders = List.of("건강상태", "주의사항", "학생개인번호", "유아개인번호");
            List<String> personalNumberOptions = List.of("학생개인번호", "유아개인번호");
            validateHeadersWithPersonalNumber(actualHeaders, requiredAllHeaders, optionalAllHeaders,
                personalNumberOptions, "일괄등록", fileName);
            return headerIndexMap;
        }

        // 5. type에 따른 양식 검증
        if (type == StudentExcelType.CARE) {
            // 요보호 등록 페이지에서는 요보호 양식만 허용
            String sheetName =
                sheet.getSheetName() != null ? sheet.getSheetName().toLowerCase() : "";
            if (!sheetName.contains("요보호")) {
                throw new CommonException(
                    "파일명: " + fileName + "\n요보호 양식만 업로드 가능합니다. " + "시트명은 '요보호'로 저장해 주세요.",
                    HttpStatus.BAD_REQUEST);
            }
            List<String> requiredCareHeaders = List.of("학년", "반", "번호", "성명", "성별");
            List<String> optionalCareHeaders = List.of("건강상태", "주의사항");
            List<String> personalNumberOptions = List.of("학생개인번호", "유아개인번호");
            validateHeadersWithPersonalNumber(actualHeaders, requiredCareHeaders,
                optionalCareHeaders, personalNumberOptions, "요보호등록", fileName);
            return headerIndexMap;
        } else if (type == StudentExcelType.SPECIAL) {
            // 특수반 등록 페이지에서는 특수반 양식만 허용
            String sheetName =
                sheet.getSheetName() != null ? sheet.getSheetName().toLowerCase() : "";
            if (!sheetName.contains("특수반")) {
                throw new CommonException(
                    "파일명: " + fileName + "\n특수반 양식만 업로드 가능합니다. " + "시트명은 '특수반'로 저장해 주세요.",
                    HttpStatus.BAD_REQUEST);
            }
            List<String> requiredSpecialHeaders = List.of("학년", "반", "번호", "성명", "성별");
            List<String> optionalSpecialHeaders = List.of("건강상태", "주의사항");
            List<String> personalNumberOptions = List.of("학생개인번호", "유아개인번호");
            validateHeadersWithPersonalNumber(actualHeaders, requiredSpecialHeaders,
                optionalSpecialHeaders, personalNumberOptions, "특수반등록", fileName);
            return headerIndexMap;
        } else {
            // 학년별등록(BASE_GRADE) 또는 일괄등록(BASE_ALL) 등 기타 타입
            // 시트명에 상관없이 컬럼 구성만으로 판별하고 통과
            return headerIndexMap;
        }
    }

    // 헤더 검증 헬퍼 메소드
    private void validateHeaders(List<String> actualHeaders, List<String> expectedHeaders,
        String templateType) {
        // 최소 컬럼 수 검증
        if (actualHeaders.size() < expectedHeaders.size()) {
            throw new CommonException(
                templateType + " 업로드 양식이 아닙니다. " + "필요한 컬럼 수: " + expectedHeaders.size() + "개, "
                    + "실제 컬럼 수: " + actualHeaders.size() + "개", HttpStatus.BAD_REQUEST);
        }

        // 필수 컬럼들이 모두 포함되어 있는지 확인
        List<String> missingHeaders = new ArrayList<>();
        for (String expected : expectedHeaders) {
            if (!actualHeaders.contains(expected)) {
                missingHeaders.add(expected);
            }
        }

        if (!missingHeaders.isEmpty()) {
            throw new CommonException(
                templateType + " 업로드 양식이 아닙니다. " + "누락된 컬럼: " + String.join(", ", missingHeaders),
                HttpStatus.BAD_REQUEST);
        }
    }

    // 🔄 유연한 헤더 검증 헬퍼 메소드 (필수 컬럼과 선택 컬럼 구분)
    private void validateHeadersFlexible(List<String> actualHeaders, List<String> requiredHeaders,
        List<String> optionalHeaders, String templateType) {
        // 필수 컬럼들이 모두 포함되어 있는지 확인
        List<String> missingRequiredHeaders = new ArrayList<>();
        for (String required : requiredHeaders) {
            if (!actualHeaders.contains(required)) {
                missingRequiredHeaders.add(required);
            }
        }

        if (!missingRequiredHeaders.isEmpty()) {
            throw new CommonException(
                templateType + " 업로드 양식이 아닙니다. " + "누락된 필수 컬럼: " + String.join(", ",
                    missingRequiredHeaders),
                HttpStatus.BAD_REQUEST);
        }

        // 선택 컬럼은 있어도 되고 없어도 됨 (검증하지 않음)
        // 로그로 선택 컬럼 존재 여부 확인
        List<String> presentOptionalHeaders = new ArrayList<>();
        for (String optional : optionalHeaders) {
            if (actualHeaders.contains(optional)) {
                presentOptionalHeaders.add(optional);
            }
        }

        if (!presentOptionalHeaders.isEmpty()) {
            log.info("{}에서 선택 컬럼 발견: {}", templateType, String.join(", ", presentOptionalHeaders));
        }
    }

    // 🔄 개인번호 옵션을 고려한 유연한 헤더 검증 메소드
    private void validateHeadersWithPersonalNumber(List<String> actualHeaders,
        List<String> requiredHeaders,
        List<String> optionalHeaders, List<String> personalNumberOptions, String templateType,
        String fileName) {

        // 필수 컬럼들이 모두 포함되어 있는지 확인
        List<String> missingRequiredHeaders = new ArrayList<>();
        for (String required : requiredHeaders) {
            if (!actualHeaders.contains(required)) {
                missingRequiredHeaders.add(required);
            }
        }

        if (!missingRequiredHeaders.isEmpty()) {
            throw new CommonException(
                "파일명: " + fileName + "\n" + templateType + " 업로드 양식이 아닙니다. " + "누락된 필수 컬럼: "
                    + String.join(", ", missingRequiredHeaders),
                HttpStatus.BAD_REQUEST);
        }

        // 개인번호 컬럼 중 하나라도 있는지 확인
        boolean hasPersonalNumber = false;
        String foundPersonalNumberColumn = null;
        for (String personalNumberOption : personalNumberOptions) {
            if (actualHeaders.contains(personalNumberOption)) {
                hasPersonalNumber = true;
                foundPersonalNumberColumn = personalNumberOption;
                break;
            }
        }

        if (hasPersonalNumber) {
            log.info("{}에서 개인번호 컬럼 발견: {}", templateType, foundPersonalNumberColumn);
        } else {
            log.debug("{}에서 개인번호 컬럼 없음 (선택사항)", templateType);
        }

        // 선택 컬럼은 있어도 되고 없어도 됨 (검증하지 않음)
        List<String> presentOptionalHeaders = new ArrayList<>();
        for (String optional : optionalHeaders) {
            if (actualHeaders.contains(optional)) {
                presentOptionalHeaders.add(optional);
            }
        }

        if (!presentOptionalHeaders.isEmpty()) {
            log.info("{}에서 선택 컬럼 발견: {}", templateType, String.join(", ", presentOptionalHeaders));
        }
    }

    // 🔄 개인번호를 유연하게 가져오는 헬퍼 메소드
    private String getPersonalNumberByHeader(Row row, Map<String, Integer> headerIndexMap) {
        // "학생개인번호" 먼저 시도
        String studentPersonalNumber = getStringValueByHeader(row, headerIndexMap, "학생개인번호");
        if (!StringProcessingUtils.isBlankOrNull(studentPersonalNumber)) {
            return studentPersonalNumber;
        }

        // "유아개인번호" 시도
        String childPersonalNumber = getStringValueByHeader(row, headerIndexMap, "유아개인번호");
        if (!StringProcessingUtils.isBlankOrNull(childPersonalNumber)) {
            return childPersonalNumber;
        }

        return null; // 둘 다 없으면 null 반환
    }

    // ⚡ 최적화된 중복 검증 메서드 (배치 처리로 성능 개선)
    private void performOptimizedDuplicateValidation(List<Student> studentList,
        StudentExcelReq request) {
        if (studentList.isEmpty()) {
            return;
        }

        log.info("⚡ 최적화된 중복 검증 시작 - 총 {}명", studentList.size());

        // 1. 엑셀 내부 중복 검증 (기존 로직 유지)
        validateInternalDuplicates(studentList);

        // 2. 배치로 기존 DB 데이터 조회 (성능 최적화)
        validateAgainstExistingDataBatch(studentList, request);
    }

    // 🔄 기존 스마트 중복 검증 메서드 (호환성 유지)
    private void performSmartDuplicateValidation(List<Student> studentList,
        StudentExcelReq request) {
        log.info("🔍 스마트 중복 검증 시작 - 총 {}명의 학생 데이터", studentList.size());

        // 1. 엑셀 내부 중복 검증
        log.info("📋 1단계: 엑셀 내부 중복 검증 시작");
        validateInternalDuplicates(studentList);
        log.info("✅ 1단계: 엑셀 내부 중복 검증 완료");

        // 2. 기존 DB 데이터와 비교하여 중복/이동 감지
        log.info("🗄️ 2단계: 기존 DB 데이터와 중복 검증 시작");
        validateAgainstExistingData(studentList, request);
        log.info("✅ 2단계: 기존 DB 데이터와 중복 검증 완료");
    }

    // 🔄 엑셀 내부 중복 검증 (중복 데이터 자동 제거)
    private void validateInternalDuplicates(List<Student> studentList) {
        int originalSize = studentList.size();
        Map<String, Student> positionMap = new HashMap<>();
        Map<String, List<Student>> nameMap = new HashMap<>();

        // 🔄 중복 제거: 같은 위치(학년-반-번호)에 여러 학생이 있으면 마지막 것만 사용
        for (int i = 0; i < studentList.size(); i++) {
            Student student = studentList.get(i);
            String positionKey = student.getYear() + "-" + student.getGrade() + "-" +
                student.getClassName() + "-" + student.getStdNo();
            String nameKey = student.getYear() + "-" + student.getGrade() + "-" +
                student.getClassName() + "-" + student.getName();

            log.debug("학생 {}번째: {}학년도 {}학년 {}반 {}번 {}",
                i + 1, student.getYear(), student.getGrade(), student.getClassName(),
                student.getStdNo(), student.getName());

            // 같은 위치에 이미 학생이 있는 경우
            if (positionMap.containsKey(positionKey)) {
                Student existing = positionMap.get(positionKey);
                // 같은 이름이면 마지막 데이터로 교체 (업데이트)
                if (existing.getName().equals(student.getName())) {
                    log.info("🔄 같은 위치, 같은 이름의 중복 데이터 발견 - 마지막 데이터로 교체: {}학년 {}반 {}번 {}",
                        student.getGrade(), student.getClassName(), student.getStdNo(),
                        student.getName());
                } else {
                    // 다른 이름이면 경고 로그만 남기고 마지막 데이터 사용
                    log.warn("⚠️ 같은 위치에 서로 다른 이름 발견 - 마지막 데이터 사용: {}학년 {}반 {}번 (기존: {}, 신규: {})",
                        student.getGrade(), student.getClassName(), student.getStdNo(),
                        existing.getName(), student.getName());
                }
            }

            // 마지막 데이터로 저장 (중복이면 덮어쓰기)
            positionMap.put(positionKey, student);

            // 같은 이름이 같은 반에 여러 명
            nameMap.computeIfAbsent(nameKey, k -> new ArrayList<>()).add(student);
        }

        // 🔄 중복 제거된 리스트로 교체 (Map의 값들을 리스트로 변환)
        studentList.clear();
        studentList.addAll(positionMap.values());

        int removedCount = originalSize - studentList.size();
        if (removedCount > 0) {
            log.info("✅ 엑셀 내부 중복 제거 완료 - 원본: {}명 → 중복 제거 후: {}명 (제거: {}명)",
                originalSize, studentList.size(), removedCount);
        }

        // 같은 이름이 같은 반에 여러 번호로 있는 경우 경고 로그
        for (Map.Entry<String, List<Student>> entry : nameMap.entrySet()) {
            if (entry.getValue().size() > 1) {
                List<Student> duplicates = entry.getValue();
                Set<String> stdNos = duplicates.stream().map(Student::getStdNo)
                    .collect(Collectors.toSet());

                if (stdNos.size() > 1) {
                    String[] keyParts = entry.getKey().split("-");
                    String stdNoList = String.join(", ", stdNos);
                    log.warn("엑셀 데이터에서 {}학년도 {}학년 {}반에 같은 이름 '{}'의 학생이 여러 번호에 있습니다: {}번",
                        keyParts[0], keyParts[1], keyParts[2], keyParts[3], stdNoList);
                }
            }
        }
    }

    // ⚡ 배치 처리로 기존 DB 데이터와 중복 검증 (미리보기용 - 전출 처리 안 함)
    private void validateAgainstExistingDataBatch(List<Student> studentList,
        StudentExcelReq request) {
        if (studentList.isEmpty()) {
            return;
        }

        // 🚀 배치로 기존 학생 데이터 조회 (한 번의 쿼리로 모든 데이터 조회)
        StudentListReq batchRequest = new StudentListReq();
        batchRequest.setSchoolOid(request.getSchoolOid());
        batchRequest.setSchoolSub(request.getSchoolSub());
        batchRequest.setYear(request.getYear());

        List<Student> existingStudents = studentMapper.selectStudentListFast(batchRequest);

        // 기존 학생들을 Map으로 변환하여 빠른 검색 (O(1))
        Map<String, Student> existingByPosition = new HashMap<>();
        Map<String, Student> existingByNameMap = new HashMap<>();

        for (Student existing : existingStudents) {
            if (!"Y".equals(existing.getTransferedYn())) {
                String positionKey = existing.getYear() + "-" + existing.getGrade() + "-" +
                    existing.getClassName() + "-" + existing.getStdNo();
                String nameKey = existing.getYear() + "-" + existing.getGrade() + "-" +
                    existing.getClassName() + "-" + existing.getName();

                existingByPosition.put(positionKey, existing);
                // 같은 이름이 여러 번호에 있을 수 있으므로 첫 번째 것만 저장
                if (!existingByNameMap.containsKey(nameKey)) {
                    existingByNameMap.put(nameKey, existing);
                }
            }
        }

        log.info("⚡ 기존 학생 데이터 로드 완료: {}명", existingStudents.size());

        // 🚀 새 학생들과 기존 학생들 비교 (검증만 수행, 전출 처리 안 함)
        for (Student newStudent : studentList) {
            String positionKey = newStudent.getYear() + "-" + newStudent.getGrade() + "-" +
                newStudent.getClassName() + "-" + newStudent.getStdNo();
            String nameKey = newStudent.getYear() + "-" + newStudent.getGrade() + "-" +
                newStudent.getClassName() + "-" + newStudent.getName();

            Student existingAtPosition = existingByPosition.get(positionKey);
            Student existingByName = existingByNameMap.get(nameKey);

            // 같은 위치에 다른 이름의 학생이 있는 경우 (저장 시 전출 처리 예정)
            if (existingAtPosition != null && !existingAtPosition.getName()
                .equals(newStudent.getName())) {
                log.info("ℹ️ 같은 번호에 다른 이름 발견: {}학년 {}반 {}번 (기존: '{}', 신규: '{}') - 저장 시 전출 처리 예정",
                    newStudent.getGrade(), newStudent.getClassName(), newStudent.getStdNo(),
                    existingAtPosition.getName(), newStudent.getName());
            }

            // 학년-반-이름이 같고 번호가 다른 경우 (저장 시 전출 처리 예정)
            if (existingByName != null && existingByName.getName().equals(newStudent.getName())) {
                if (!existingByName.getStdNo().equals(newStudent.getStdNo())) {
                    log.info("ℹ️ 번호 이동 감지: {}학년 {}반 '{}' 학생이 {}번에서 {}번으로 이동 - 저장 시 전출 처리 예정",
                        newStudent.getGrade(), newStudent.getClassName(), newStudent.getName(),
                        existingByName.getStdNo(), newStudent.getStdNo());
                }
            }
        }
    }

    // 🔄 기존 DB 데이터와 비교하여 중복/이동 감지 (기존 방식, 호환성 유지)
    private void validateAgainstExistingData(List<Student> studentList, StudentExcelReq request) {
        for (Student newStudent : studentList) {
            log.debug("🔍 DB 중복 검증: {}학년도 {}학년 {}반 {}번 {}",
                newStudent.getYear(), newStudent.getGrade(), newStudent.getClassName(),
                newStudent.getStdNo(), newStudent.getName());

            // 1. 같은 위치(학년-반-번호)에 다른 이름의 학생이 있는지 확인
            List<Student> existingByPosition = studentMapper.selectByAcademicInfo(newStudent);
            existingByPosition = existingByPosition.stream()
                .filter(student -> !"Y".equals(student.getTransferedYn()))
                .collect(Collectors.toList());

            if (!existingByPosition.isEmpty()) {
                Student existingStudent = existingByPosition.get(0);
                log.info("🗄️ DB에서 같은 위치 학생 발견: {}", existingStudent.getName());

                if (!existingStudent.getName().equals(newStudent.getName())) {
                    log.error("❌ DB 중복 에러: 기존 '{}' vs 신규 '{}'", existingStudent.getName(),
                        newStudent.getName());
                    throw new CommonException(
                        String.format("이미 %s학년도 %s학년 %s반 %s번에 '%s' 학생이 등록되어 있습니다. " +
                                "새로 등록하려는 '%s' 학생과 이름이 다릅니다.",
                            newStudent.getYear(), newStudent.getGrade(), newStudent.getClassName(),
                            newStudent.getStdNo(), existingStudent.getName(), newStudent.getName()),
                        HttpStatus.BAD_REQUEST);
                } else {
                    log.info("✅ 같은 위치, 같은 이름 (업데이트 허용): {}", newStudent.getName());
                }
            }

            // 2. 같은 이름의 학생이 다른 위치에 있는지 확인 (번호 이동 감지)
            List<Student> existingByName = studentMapper.selectByAcademicInfoAndName(newStudent);
            existingByName = existingByName.stream()
                .filter(student -> !"Y".equals(student.getTransferedYn()))
                .collect(Collectors.toList());

            if (!existingByName.isEmpty()) {
                Student existingStudent = existingByName.get(0);
                if (!existingStudent.getStdNo().equals(newStudent.getStdNo())) {
                    log.info("학생 번호 이동 감지: {}학년도 {}학년 {}반 '{}' 학생이 {}번에서 {}번으로 이동",
                        newStudent.getYear(), newStudent.getGrade(), newStudent.getClassName(),
                        newStudent.getName(), existingStudent.getStdNo(), newStudent.getStdNo());
                }
            }
        }
    }

    // 헤더명으로 셀 값 추출하는 헬퍼 메소드
    private String getStringValueByHeader(Row row, Map<String, Integer> headerIndexMap,
        String headerName) {
        Integer columnIndex = headerIndexMap.get(headerName);
        if (columnIndex == null) {
            log.debug("🔍 헤더 '{}' 찾을 수 없음", headerName);
            return null; // 해당 헤더가 없으면 null 반환
        }

        String cellValue = ExcelUtils.getStringCellValue(row.getCell(columnIndex));
        log.debug("🔍 헤더 '{}' (컬럼 {}) 값: '{}'", headerName, columnIndex, cellValue);
        return cellValue;
    }

    // ⚡ 최적화된 삭제 체크 (2단계 접근법으로 성능 개선)
    public RemoveCheckRes removeCheck(List<Integer> studentOid) {
        long startTime = System.currentTimeMillis();

        RemoveCheckRes response = RemoveCheckRes.builder().build();
        response.setOid(new ArrayList<>());

        // 🚀 1단계: 일지 기록이 있는 학생 OID만 빠르게 조회
        List<StudentCheckRes> studentCheckRes = studentMapper.selectStudentsWithRecords(studentOid);

        List<Integer> schOidList = studentCheckRes.stream().map(e -> e.getSchoolOid()).distinct()
            .toList();

        for (int schOid : schOidList) {
            authUtils.isSchoolMemberBySchoolOid(schOid);
        }

        List<Integer> studentsWithRecords = studentCheckRes.stream().map(StudentCheckRes::getOid)
            .toList();

        if (studentsWithRecords.isEmpty()) {
            // 모든 학생 삭제 가능
            response.setIsPossible(YN.Y);
            log.info("⚡ 삭제 체크 완료 - 전체 삭제 가능, 시간: {}ms, 대상: {}명",
                System.currentTimeMillis() - startTime, studentOid.size());
            return response;
        }

        // 🚀 2단계: 일지 기록이 있는 학생들의 기본 정보만 조회
        List<Student> studentsWithRecordsInfo = studentMapper.selectBasicByOidList(
            studentsWithRecords);

        List<Integer> schOidList2 = studentsWithRecordsInfo.stream().map(Student::getSchoolOid)
            .distinct().toList();

        for (int schOid : schOidList2) {
            authUtils.isSchoolMemberBySchoolOid(schOid);
        }

        StringBuilder sb = new StringBuilder();
        for (Student student : studentsWithRecordsInfo) {
            response.getOid().add(student.getOid());
            if (!sb.isEmpty()) {
                sb.append(", ");
            }
            sb.append(student.getGrade()).append("학년 ").append(student.getClassName())
                .append("반 ").append(student.getName());
        }

        sb.insert(0, "'");
        sb.append("' 의\n일지 기록이 있으므로,\n나머지 명단만 삭제됩니다.");

        response.setIsPossible(YN.N);
        response.setMessage(sb.toString());

        log.info("⚡ 삭제 체크 완료 - 일부 삭제 불가, 시간: {}ms, 전체: {}명, 삭제불가: {}명",
            System.currentTimeMillis() - startTime, studentOid.size(), studentsWithRecords.size());

        return response;
    }

    // 🔄 기존 삭제 체크 (호환성 유지용, 필요시 사용)
    public RemoveCheckRes removeCheckLegacy(List<Integer> studentOid) {

        RemoveCheckRes response = RemoveCheckRes.builder().build();
        response.setOid(new ArrayList<>());

        StringBuilder sb = new StringBuilder();

        List<Student> studentList = studentMapper.selectByOidList(studentOid);

        for (Student student : studentList) {

            // 증상, 처치 기록이 있는지 확인
            if (student.getSymptomTreatmentCount() > 0) {
                response.getOid().add(student.getOid());
                if (!sb.isEmpty()) {
                    sb.append(", ");
                }
                sb.append(student.getGrade()).append("학년 ").append(student.getClassName())
                    .append("반 ").append(student.getName());
            }
        }

        if (!sb.isEmpty()) {
            sb.insert(0, "'");
            sb.append("' 의\n일지 기록이 있으므로,\n나머지 명단만 삭제됩니다.");

            response.setIsPossible(YN.N);
            response.setMessage(sb.toString());

            return response;
        }

        response.setIsPossible(YN.Y);

        return response;
    }

    // 삭제
    @Transactional
    public void removeStudent(List<Integer> studentOid) {

        AuthenticationObject ao = authUtils.getPrincipal();

        // removeCheck에서 이미 검증했으므로 바로 삭제 가능한 OID만 필터링
        RemoveCheckRes checkResult = removeCheck(studentOid);

        if (checkResult.getIsPossible() == YN.Y) {
            log.info("학생 삭제 시작 - memberOid: {}, size: {}", ao.getMember().getOid(),
                studentOid.size());
            // 모든 학생 삭제 가능
            studentMapper.deleteByOidList(studentOid);

            log.info("학생 삭제 종료 - memberOid: {}, size: {}", ao.getMember().getOid(),
                studentOid.size());
        } else {

            // 일부만 삭제 가능 - 삭제 불가능한 OID 제외
            List<Integer> removableOids = studentOid.stream()
                .filter(oid -> !checkResult.getOid().contains(oid)).toList();

            log.info("학생 삭제 시작 - memberOid: {}, size: {}", ao.getMember().getOid(),
                removableOids.size());

            if (!removableOids.isEmpty()) {
                studentMapper.deleteByOidList(removableOids);
            }

            log.info("학생 삭제 종료 - memberOid: {}, size: {}", ao.getMember().getOid(),
                removableOids.size());
        }

    }

    /**
     * 업로드 타입에 따른 필수 컬럼 안내 메시지 생성
     */
    private String getRequiredColumnsMessage(StudentExcelType type) {
        switch (type) {
            case BASE_GRADE:
                return "필수 컬럼: 반, 번호, 성명, 성별\n" +
                    "선택 컬럼: 학년, 요보호, 특수반, 건강상태, 주의사항, 학생개인번호, 유아개인번호";
            case BASE_ALL:
                return "필수 컬럼: 학년, 반, 번호, 성명, 성별\n" +
                    "선택 컬럼: 건강상태, 주의사항, 요보호, 특수반, 학생개인번호, 유아개인번호";
            case CARE:
                return "필수 컬럼: 학년, 반, 번호, 성명, 성별\n" +
                    "선택 컬럼: 건강상태, 주의사항, 학생개인번호, 유아개인번호 (요보호는 자동으로 Y로 설정됩니다)";
            case SPECIAL:
                return "필수 컬럼: 학년, 반, 번호, 성명, 성별\n" +
                    "선택 컬럼: 건강상태, 주의사항, 학생개인번호, 유아개인번호 (특수반은 자동으로 Y로 설정됩니다)";
            default:
                return "필수 컬럼: 학년, 반, 번호, 성명, 성별\n" +
                    "선택 컬럼: 건강상태, 주의사항, 요보호, 특수반, 학생개인번호, 유아개인번호";
        }
    }
}