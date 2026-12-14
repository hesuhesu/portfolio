package com.healingsam.angeljournal.user.worker.service;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.ExcelUtils;
import com.healingsam.angeljournal.common.utils.FileUtils;
import com.healingsam.angeljournal.common.utils.MessageUtils;
import com.healingsam.angeljournal.common.utils.StringProcessingUtils;
import com.healingsam.angeljournal.user.admin.program.management.service.AdminProgramManagementService;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.domain.Worker;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import com.healingsam.angeljournal.user.student.dto.res.RemoveCheckRes;
import com.healingsam.angeljournal.user.worker.dto.req.WorkerExcelReq;
import com.healingsam.angeljournal.user.worker.dto.req.WorkerHealthModifyReq;
import com.healingsam.angeljournal.user.worker.dto.req.WorkerListReq;
import com.healingsam.angeljournal.user.worker.dto.req.WorkerModifyReq;
import com.healingsam.angeljournal.user.worker.dto.req.WorkerSaveReq;
import com.healingsam.angeljournal.user.worker.dto.res.WorkerCheckRes;
import com.healingsam.angeljournal.user.worker.dto.res.WorkerSaveRes;
import com.healingsam.angeljournal.user.worker.mapper.WorkerMapper;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.WorkbookFactory;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class WorkerService {

    private final SchoolMapper schoolMapper;
    private final WorkerMapper workerMapper;
    private final FileUtils fileUtils;
    private final AdminProgramManagementService adminProgramManagementService;
    private final AuthUtils authUtils;

    // 교직원 목록
    public List<Worker> findWorkerList(WorkerListReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

//        ProgramSettingRes programSetting = adminProgramManagementService.findProgramSetting();
//
//        request.setEmployeeRegistSort(programSetting.getEmployeeRegistSort());

        return workerMapper.selectWorkerList(request);
    }

    // 교직원 인원 수
    public int findWorkerListCount(WorkerListReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        return workerMapper.selectWorkerListCount(request);
    }


    // 교직원 등록
    @Transactional
    public List<WorkerSaveRes> saveWorker(List<WorkerSaveReq> req) {

        List<Integer> schOidList = req.stream().map(WorkerSaveReq::getSchoolOid).distinct()
            .toList();

        for (int schOid : schOidList) {
            authUtils.isSchoolMemberBySchoolOid(schOid);
        }

        List<WorkerSaveRes> response = new ArrayList<>();

        for (WorkerSaveReq workerSaveReq : req) {
            schoolMapper.selectByOid(workerSaveReq.getSchoolOid())
                .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

            Worker entity = workerSaveReq.toEntity();

            int result = workerMapper.insertWorker(entity);

            if (result < 1) {
                log.error("교직원 정보 생성 실패 - idfyNo: {}", workerSaveReq.getIdfyNo());
                throw new CommonException(ExceptionCode.STUDENT_INSERT_ERROR,
                    HttpStatus.INTERNAL_SERVER_ERROR);
            }

            response.add(
                WorkerSaveRes.builder().oid(entity.getOid()).idfyNo(entity.getIdfyNo()).build());
        }

        return response;
    }

    @Transactional
    public List<WorkerSaveRes> saveWorkerOnly(WorkerSaveReq req) {

        authUtils.isSchoolMemberBySchoolOid(req.getSchoolOid());

        List<WorkerSaveRes> response = new ArrayList<>();

        schoolMapper.selectByOid(req.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        Worker entity = req.toEntity();

        int result = workerMapper.insertWorker(entity);

        if (result < 1) {
            log.error("교직원 정보 생성 실패 - idfyNo: {}", req.getIdfyNo());
            throw new CommonException(ExceptionCode.STUDENT_INSERT_ERROR,
                HttpStatus.INTERNAL_SERVER_ERROR);
        }

        return response;
    }

    // 테이블 내용 엑셀 다운로드
    public byte[] downloadExcel(WorkerListReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        request.setLimit(null);
        request.setOffset(null);

        List<Worker> workerList = findWorkerList(request);

        if (workerList.isEmpty()) {
            throw new CommonException(ExceptionCode.WORKER_LIST_NOT_FOUND);
        }

        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        try {
            String fileName = "교직원_목록.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            Sheet sheet = workbook.getSheetAt(0); // 첫 번째 시트

            // 학교명
            sheet.getRow(2).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue("학교명 : " + school.getSchoolName());

            // 학년도
            sheet.getRow(3).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(request.getYear() + " 학년도");

            int row = 5;
            for (int i = 1; i <= workerList.size(); i++) {

                Worker worker = workerList.get(i - 1);

                Row currentRow = sheet.getRow(row);
                if (currentRow == null) {
                    currentRow = sheet.createRow(row);
                }

                // 윗 행 셀 스타일 복사 (입력 첫 행 제외)
                if (row > 5) {
                    for (int j = 0; j <= 9; j++) {
                        currentRow.getCell(j, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                            .setCellStyle(sheet.getRow(row - 1)
                                .getCell(j, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                                .getCellStyle());
                    }
                }

                // No
                currentRow.getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(i);

                // 교원/직원 구분
                currentRow.getCell(1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(worker.getCategory().equals("T") ? "교원" : "직원");

                // 부서 및 소속
                currentRow.getCell(2, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(worker.getDepartment());

                // 이름
                currentRow.getCell(3, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(worker.getName());

                // 성별
                currentRow.getCell(4, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(worker.getGender().equals("M") ? "남성" : "여성");

                // 요보호
                currentRow.getCell(5, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(worker.getTocareYn().equals("Y") ? "해당" : "");

                // 건강상태
                currentRow.getCell(6, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(worker.getHealthMemo());

                // 주의사항
                currentRow.getCell(7, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(worker.getCaution());

                // 비고
                currentRow.getCell(8, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(worker.getHealthMemo());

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

    // 엑셀로 데이터 추가
    @Transactional
    public List<Worker> addWorkerAsFile(WorkerExcelReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        List<Worker> workerList = new ArrayList<>();

        try (InputStream is = request.getFile()
            .getInputStream(); Workbook workbook = WorkbookFactory.create(is)) {

            Sheet sheet = workbook.getSheetAt(0);

            for (int rowIndex = 1; rowIndex <= sheet.getLastRowNum(); rowIndex++) {
                Row row = sheet.getRow(rowIndex);
                if (row == null) {
                    continue;
                }

                String category = ExcelUtils.getStringCellValue(row.getCell(0));
                String department = ExcelUtils.getStringCellValue(row.getCell(1));
                String name = ExcelUtils.getStringCellValue(row.getCell(2));
                String gender = ExcelUtils.getStringCellValue(row.getCell(3));
                String tocareYn = ExcelUtils.getStringCellValue(row.getCell(4));
                String healthMemo = ExcelUtils.getStringCellValue(row.getCell(5));
                String caution = ExcelUtils.getStringCellValue(row.getCell(6));

                boolean allEmpty = Stream.of(category, name, gender, tocareYn, healthMemo, caution)
                    .allMatch(StringProcessingUtils::isBlankOrNull);

                if (allEmpty) {
                    break;
                }

                // 입력값 validation
                if (StringProcessingUtils.isBlankOrNull(category)) {
                    throw new CommonException(MessageUtils.noneExcelFieldMessage(rowIndex, "교원/직원"),
                        HttpStatus.BAD_REQUEST);
                }

                if (StringProcessingUtils.isBlankOrNull(name)) {
                    throw new CommonException(MessageUtils.noneExcelFieldMessage(rowIndex, "이름"),
                        HttpStatus.BAD_REQUEST);
                }

                if (StringProcessingUtils.isBlankOrNull(gender)) {
                    throw new CommonException(MessageUtils.noneExcelFieldMessage(rowIndex, "성별"),
                        HttpStatus.BAD_REQUEST);
                }

                if (!StringProcessingUtils.isBlankOrNull(category) && !category.equals("교원")
                    && !category.equals("직원")) {
                    throw new CommonException(
                        MessageUtils.notValidExcelFieldMessage(rowIndex, "교원/직원")
                            + "\n('교원' 또는 '직원'만 가능합니다)", HttpStatus.BAD_REQUEST);
                }

                if (!StringProcessingUtils.isBlankOrNull(tocareYn) && !tocareYn.equals("해당")
                    && !tocareYn.equals("해당없음")) {
                    throw new CommonException(
                        MessageUtils.notValidExcelFieldMessage(rowIndex, "요보호")
                            + "\n('해당' 또는 미기재만 가능합니다.)", HttpStatus.BAD_REQUEST);
                }

                if (!gender.equals("남") && !gender.equals("남성") && !gender.equals("남자")
                    && !gender.equals("여") && !gender.equals("여성") && !gender.equals("여자")) {
                    throw new CommonException(MessageUtils.notValidExcelFieldMessage(rowIndex, "성별")
                        + "\n('남', '남성', '남자' 또는 '여', '여성', '여자'만 가능합니다.)", HttpStatus.BAD_REQUEST);
                }

                Worker worker = Worker.builder().category(category.equals("교원") ? "T" : "E")
                    .schoolOid(request.getSchoolOid()).transferedYn("N").department(department)
                    .name(name).gender(
                        gender.equals("남") || gender.equals("남성") || gender.equals("남자") ? "M"
                            : "F").tocareYn(tocareYn != null && tocareYn.equals("해당") ? "Y" : "N")
                    .healthMemo(healthMemo).year(request.getYear()).caution(caution).type(1)
                    .build();

                workerList.add(worker);
            }

        } catch (Exception e) {
            e.printStackTrace();
            throw new CommonException(e);
        }

        // 교직원 데이터 저장
//        for (Worker w : workerList) {
//            workerMapper.insertWorker(w);
//        }

        return workerList;
    }

    // 건상 상태 / 주의사항 수정
    public void modifyHealth(WorkerHealthModifyReq request) {

        Worker worker = workerMapper.selectByOid(request.getWorkerOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.WORKER_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(worker.getSchoolOid());

        workerMapper.updateWorkerHealth(request);
    }

    // 정보 수정
    public List<Worker> modifyWorker(List<WorkerModifyReq> request) {

        List<Worker> workerList = workerMapper.selectByOidList(
            request.stream().map(WorkerModifyReq::getWorkerOid).collect(Collectors.toList()));

        List<Integer> schOidList = workerList.stream().map(Worker::getSchoolOid).distinct()
            .toList();

        for (int schOid : schOidList) {
            authUtils.isSchoolMemberBySchoolOid(schOid);
        }

        List<Worker> response = new ArrayList<>();

        for (WorkerModifyReq workerModifyReq : request) {

            List<Worker> found = workerList.stream()
                .filter(e -> Objects.equals(e.getOid(), workerModifyReq.getWorkerOid())).toList();

            if (found.isEmpty()) {
                throw new CommonException(ExceptionCode.WORKER_NOT_FOUND);
            }

            Worker worker = found.getFirst();

//            worker.setGrade(workerModifyReq.getGrade());
//            worker.setClassName(workerModifyReq.getClassName());
            worker.setDepartment(workerModifyReq.getDepartment());
            worker.setName(workerModifyReq.getName());
            worker.setGender(workerModifyReq.getGender().name());
            worker.setTocareYn(workerModifyReq.getTocareYn().name());
            worker.setHealthMemo(workerModifyReq.getHealthMemo());
            worker.setCaution(workerModifyReq.getCaution());
            worker.setCategory(workerModifyReq.getCategory().name());

            workerMapper.updateByOid(worker);

            response.add(worker);
        }

        return response;
    }

    private static Worker getWorker(WorkerModifyReq workerModifyReq, List<Worker> found) {
        Worker worker = found.getFirst();

//            worker.setGrade(workerModifyReq.getGrade());
//            worker.setClassName(workerModifyReq.getClassName());
        worker.setDepartment(workerModifyReq.getDepartment());
        worker.setName(workerModifyReq.getName());
        worker.setGender(workerModifyReq.getGender().name());
        worker.setTocareYn(workerModifyReq.getTocareYn().name());
        worker.setHealthMemo(workerModifyReq.getHealthMemo());
        worker.setCaution(workerModifyReq.getCaution());
        worker.setCategory(workerModifyReq.getCategory().name());
        return worker;
    }

    // ⚡ 최적화된 삭제 체크 (2단계 접근법으로 성능 개선)
    public RemoveCheckRes removeCheck(List<Integer> workerOid) {
        long startTime = System.currentTimeMillis();

        RemoveCheckRes response = RemoveCheckRes.builder().build();
        response.setOid(new ArrayList<>());

        // 🚀 1단계: 일지 기록이 있는 교직원 OID만 빠르게 조회
        List<WorkerCheckRes> workerCheckRes = workerMapper.selectWorkersWithRecords(workerOid);

        List<Integer> schOidList = workerCheckRes.stream().map(WorkerCheckRes::getSchoolOid)
            .distinct()
            .toList();

        for (int schOid : schOidList) {
            authUtils.isSchoolMemberBySchoolOid(schOid);
        }

        List<Integer> workersWithRecords = workerCheckRes.stream().map(WorkerCheckRes::getPatientOid)
            .collect(Collectors.toList());

        if (workersWithRecords.isEmpty()) {
            // 모든 학생 삭제 가능
            response.setIsPossible(YN.Y);
            log.info("⚡ 삭제 체크 완료 - 전체 삭제 가능, 시간: {}ms, 대상: {}명",
                System.currentTimeMillis() - startTime, workerOid.size());
            return response;
        }

        // 🚀 2단계: 일지 기록이 있는 교직원들의 기본 정보만 조회
        List<Worker> workersWithRecordsInfo = workerMapper.selectBasicByOidList(workersWithRecords);

        List<Integer> schOidList2 = workersWithRecordsInfo.stream().map(Worker::getSchoolOid).distinct()
            .toList();

        for (int schOid : schOidList2) {
            authUtils.isSchoolMemberBySchoolOid(schOid);
        }

        StringBuilder sb = new StringBuilder();
        for (Worker worker : workersWithRecordsInfo) {
            response.getOid().add(worker.getOid());
            if (!sb.isEmpty()) {
                sb.append(", ");
            }
            sb.append(worker.getCategory() == null ? null : worker.getCategory().equals("T") ? "교원 "
                : worker.getCategory().equals("E") ? "직원 " : "").append(worker.getName());
        }

        sb.insert(0, "'");
        sb.append("' 의\n일지 기록이 있으므로,\n나머지 명단만 삭제됩니다.");

        response.setIsPossible(YN.N);
        response.setMessage(sb.toString());

        log.info("⚡ 삭제 체크 완료 - 일부 삭제 불가, 시간: {}ms, 전체: {}명, 삭제불가: {}명",
            System.currentTimeMillis() - startTime, workerOid.size(), workersWithRecords.size());

        return response;
    }

    // 삭제
    @Transactional
    public void removeWorker(List<Integer> workerOid) {

        AuthenticationObject ao = authUtils.getPrincipal();

        // removeCheck에서 이미 검증했으므로 바로 삭제 가능한 OID만 필터링
        RemoveCheckRes checkResult = removeCheck(workerOid);

        if (checkResult.getIsPossible() == YN.Y) {
            log.info("교직원 삭제 시작 - memberOid: {}, size: {}", ao.getMember().getOid(),
                workerOid.size());
            // 모든 교직원 삭제 가능
            workerMapper.deleteByOidList(workerOid);

            log.info("교직원 삭제 종료 - memberOid: {}, size: {}", ao.getMember().getOid(),
                workerOid.size());
        } else {

            // 일부만 삭제 가능 - 삭제 불가능한 OID 제외
            List<Integer> removableOids = workerOid.stream()
                .filter(oid -> !checkResult.getOid().contains(oid)).toList();

            log.info("교직원 삭제 시작 - memberOid: {}, size: {}", ao.getMember().getOid(),
                removableOids.size());

            if (!removableOids.isEmpty()) {
                workerMapper.deleteByOidList(removableOids);
            }

            log.info("교직원 삭제 종료 - memberOid: {}, size: {}", ao.getMember().getOid(),
                removableOids.size());
        }
    }
}
