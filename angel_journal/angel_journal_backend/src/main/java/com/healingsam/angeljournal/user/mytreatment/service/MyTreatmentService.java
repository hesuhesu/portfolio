package com.healingsam.angeljournal.user.mytreatment.service;

import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.FileUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.commcode.mapper.CommcodeMapper;
import com.healingsam.angeljournal.user.diary.log.mapper.DiaryLogMapper;
import com.healingsam.angeljournal.user.domain.Commcode;
import com.healingsam.angeljournal.user.domain.Mytreatment;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.domain.Symptom;
import com.healingsam.angeljournal.user.domain.SymptomLog;
import com.healingsam.angeljournal.user.domain.TreatmentLog;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.mytreatment.dto.req.MyTreatmentListReq;
import com.healingsam.angeljournal.user.mytreatment.dto.req.MyTreatmentSave2Req;
import com.healingsam.angeljournal.user.mytreatment.dto.req.MyTreatmentSave2Req.Info;
import com.healingsam.angeljournal.user.mytreatment.dto.req.MyTreatmentSave2Req.SymptomInfo;
import com.healingsam.angeljournal.user.mytreatment.dto.req.MyTreatmentSave2Req.TreatmentInfo;
import com.healingsam.angeljournal.user.mytreatment.dto.req.MyTreatmentSaveReq;
import com.healingsam.angeljournal.user.mytreatment.dto.req.MyTreatmentSymptomSaveReq;
import com.healingsam.angeljournal.user.mytreatment.dto.req.MyTreatmentTrSaveReq;
import com.healingsam.angeljournal.user.mytreatment.dto.res.MyTreatmentListRes;
import com.healingsam.angeljournal.user.mytreatment.dto.res.MyTreatmentSymptomSaveRes;
import com.healingsam.angeljournal.user.mytreatment.dto.res.MyTreatmentTrSaveRes;
import com.healingsam.angeljournal.user.mytreatment.mapper.MyTreatmentMapper;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import com.healingsam.angeljournal.user.symptom.log.mapper.SymptomLogMapper;
import com.healingsam.angeljournal.user.symptom.mapper.SymptomMapper;
import com.healingsam.angeljournal.user.symptom.service.SymptomService;
import com.healingsam.angeljournal.user.treatment.log.mapper.TreatmentLogMapper;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class MyTreatmentService {

    private final MyTreatmentMapper myTreatmentMapper;
    private final SymptomMapper symptomMapper;
    private final SymptomLogMapper symptomLogMapper;
    private final TreatmentLogMapper treatmentLogMapper;
    private final SchoolMapper schoolMapper;
    private final FileUtils fileUtils;
    private final DiaryLogMapper diaryLogMapper;
    private final CommcodeMapper commcodeMapper;
    private final SymptomService symptomService;
    private final AuthUtils authUtils;

    @Transactional(readOnly = true)
    public List<MyTreatmentListRes> findMyTreatmentList(MyTreatmentListReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        List<MyTreatmentListRes> response = myTreatmentMapper.selectMyTreatmentList(request);

        // 해당 학교 모든 병명 조회
        List<Symptom> allSymptom = symptomService.findAllSymptom(request.getSchoolOid());

        // 모든 계통 조회 필터인지 여부
        boolean isAllFilter = false;

        if (request.getSymptomCategoryCodeList() == null || request.getSymptomCategoryCodeList()
            .isEmpty()) {
            isAllFilter = true;
        } else {
            List<String> symptomCodeList = commcodeMapper.selectAllByCategory("SC").stream().map(
                    Commcode::getCode)
                .toList();
            if (symptomCodeList.size() == request.getSymptomCategoryCodeList().size()) {
                isAllFilter = true;
            }
        }

        for (MyTreatmentListRes list : response) {
            list.setDetail(allSymptom);
            list.setIsAllFilter(isAllFilter);
        }

        return response;
    }

    public byte[] downloadExcel(MyTreatmentListReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        List<MyTreatmentListRes> myTreatmentList = findMyTreatmentList(request);

        if (myTreatmentList.isEmpty()) {
            throw new CommonException(ExceptionCode.MY_TREATMENT_LIST_NOT_FOUND);
        }

        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        try {
            String fileName = "맞춤처방_목록.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            Sheet sheet = workbook.getSheetAt(0); // 첫 번째 시트

            // 학교명
            sheet.getRow(2).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue("학교명 : " + school.getSchoolName());

            int row = 4;
            for (int i = 1; i <= myTreatmentList.size(); i++) {

                MyTreatmentListRes myTreatment = myTreatmentList.get(i - 1);

                Row currentRow = sheet.getRow(row);
                if (currentRow == null) {
                    currentRow = sheet.createRow(row);
                }

                currentRow.getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(i);

                Set<String> category = myTreatment.getSymptomCategory();
                Set<String> categoryCode = myTreatment.getSymptomCategoryCode();

                String result = (category == null || category.isEmpty())
                    && (categoryCode == null || categoryCode.isEmpty())
                    ? ""
                    : String.join(",",
                        (category != null && !category.isEmpty())
                            ? category
                            : categoryCode
                    );
                currentRow.getCell(1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(result);

                currentRow.getCell(2, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(
                        myTreatment.getSymptomList() == null || myTreatment.getSymptomList()
                            .isEmpty() ? ""
                            : String.join(", ",
                                myTreatment.getSymptomList().stream().map(
                                    MyTreatmentListRes.SymptomInfo::getSymptom).toList()));

                currentRow.getCell(3, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                    myTreatment.getTreatmentList() == null || myTreatment.getTreatmentList()
                        .isEmpty() ? "" :
                        String.join(", ", myTreatment.getTreatmentList().stream()
                            .map(MyTreatmentListRes.TreatmentInfo::getTreatment).toList()));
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

    // 나의 처방 페이지에서 저장
    @Transactional
    public List<MyTreatmentListRes> saveMyTreatment2(MyTreatmentSave2Req request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        Integer treatNo = null;

        for (Info info : request.getList()) {

            if (info.getTreatNo() != null) {
                treatNo = Integer.valueOf(info.getTreatNo());

                // 기존 데이터 삭제
                myTreatmentMapper.deleteMyTreatmentSchool(request.getSchoolOid(), treatNo);
            } else {
                // 학교별 treat_no 다음 시퀀스 값 조회
                treatNo = myTreatmentMapper.selectNextTreatNo(request.getSchoolOid());
            }

            List<SymptomInfo> symptomList = info.getSymptomList();

            // 증상 계통 저장
            myTreatmentMapper.insertSymptomCode(request.getSchoolOid(), treatNo,
                info.getSymptomCategoryCode().stream().distinct().toList());

            for (MyTreatmentSave2Req.SymptomInfo symptom : symptomList) {

                // 증상 정보 저장
                myTreatmentMapper.insertSymptom(request.getSchoolOid(), treatNo,
                    symptom.getSymptom());
            }

            for (TreatmentInfo ti : info.getTreatmentList()) {
                if (ti.getMedicineOid() == null) {
                    if (ti.getTreatmentCode() == null || ti.getTreatmentCode().isEmpty()) {
                        throw new CommonException("처치 요청 정보를 확인해주세요.", HttpStatus.BAD_REQUEST);
                    }
                    myTreatmentMapper.insertTreatmentCode(request.getSchoolOid(), treatNo,
                        ti.getTreatmentCode(), ti.getTreatment());
                } else {
                    myTreatmentMapper.insertMedicine(request.getSchoolOid(), treatNo,
                        ti.getMedicineOid(), ti.getTreatment());
                }
            }
        }

        List<MyTreatmentListRes> response = findMyTreatmentList(
            MyTreatmentListReq.builder().schoolOid(request.getSchoolOid())
                .build());

        setNewTreatNo(request, response);

//        sortTreatNo(response);

        return response;
    }

    @Transactional
    public void setNewTreatNo(MyTreatmentSave2Req request, List<MyTreatmentListRes> response) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        if (!request.getList().isEmpty()
            && request.getList().getFirst().getReorderModified() != null && request.getList()
            .getFirst().getReorderModified()) {
            for (int i = 0; i < request.getList().size(); i++) {
                int finalI = i;
                MyTreatmentListRes target = response.stream().filter(
                        e -> e.getTreatNo() == Integer.parseInt(
                            request.getList().get(finalI).getTreatNo()))
                    .toList().getFirst();
                myTreatmentMapper.updateTreatNo(
                    target.getList().stream().map(MyTreatmentListRes.Info::getOid)
                        .toList(), i + 1
                );
            }
        }
    }

    // treat_no 정렬 후 업데이트
    @Transactional
    public void sortTreatNo(List<MyTreatmentListRes> list) {

        if (list.isEmpty()) {
            return;
        }

        if (!list.getFirst().getIsAllFilter()) {
            return;
        }

        List<Integer> treatNoList = list.stream().map(MyTreatmentListRes::getTreatNo).distinct()
            .toList();

        for (int i = 1; i <= treatNoList.size(); i++) {
            int no = treatNoList.get(i - 1);

            MyTreatmentListRes groupMyTreatment = list.stream().filter(e -> e.getTreatNo() == no)
                .toList()
                .getFirst();

            myTreatmentMapper.updateTreatNo(
                groupMyTreatment.getList()
                    .stream().map(MyTreatmentListRes.Info::getOid).toList(), i
            );

            groupMyTreatment.setTreatNo(no);
        }
    }

    // 맞춤처방 - 증상 단일 추가
    @Transactional
    public MyTreatmentSymptomSaveRes addMyTreatmentSymptom(MyTreatmentSymptomSaveReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        List<Mytreatment> myTreatments = myTreatmentMapper.selectByTreatmentNumber(
            request.getSchoolOid(), request.getTreatNo());

        if (myTreatments.isEmpty()) {
            throw new CommonException(ExceptionCode.MY_TREATMENT_NOT_FOUND);
        }

        int result = 0;

        // 증상 정보 추가
        Mytreatment entity = Mytreatment.builder().schoolOid(request.getSchoolOid())
            .treatNo(request.getTreatNo())
            .symptom(request.getSymptom())
            .build();

        result = myTreatmentMapper.insertMyTreatment(entity);

        if (result < 1) {
            throw new CommonException(ExceptionCode.MY_TREATMENT_SYMPTOM_INSERT_ERROR);
        }

        // 증상 계통 정보 추가
        Mytreatment symptomCategory = Mytreatment.builder().schoolOid(request.getSchoolOid())
            .treatNo(request.getTreatNo())
            .sympCatcode(request.getSymptomCategoryCode())
            .build();

        result = myTreatmentMapper.insertMyTreatment(symptomCategory);

        Boolean valid = myTreatmentMapper.checkSymptomCategoryValid(request.getSchoolOid(),
            request.getTreatNo());

        if (valid == null || !valid) {
            myTreatmentMapper.deleteMyTreatment(symptomCategory.getIdx(), request.getTreatNo());
        }

        if (result < 1) {
            throw new CommonException(ExceptionCode.MY_TREATMENT_SYMPTOM_INSERT_ERROR);
        }

        return MyTreatmentSymptomSaveRes.builder().oid(entity.getIdx())
            .schoolOid(entity.getSchoolOid()).symptom(entity.getSymptom())
            .treatNo(entity.getTreatNo())
            .symptomCategoryCode(entity.getSympCatcode()).build();
    }

    // 맞춤처방 - 처방 단일 추가
    @Transactional
    public MyTreatmentTrSaveRes addMyTreatmentTr(MyTreatmentTrSaveReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        List<Mytreatment> myTreatments = myTreatmentMapper.selectByTreatmentNumber(
            request.getSchoolOid(), request.getTreatNo());

        if (myTreatments.isEmpty()) {
            throw new CommonException(ExceptionCode.MY_TREATMENT_NOT_FOUND);
        }

        int result = 0;

        // 처치 정보 추가
        Mytreatment entity = Mytreatment.builder().schoolOid(request.getSchoolOid())
            .treatNo(request.getTreatNo())
            .treatment(request.getTreatment())
            .treatCd(request.getMedicineOid() == null ? request.getTreatmentCode() : null)
            .medicineOid(request.getMedicineOid() == null ? null : request.getMedicineOid())
            .build();

        result = myTreatmentMapper.insertMyTreatment(entity);

        if (result < 1) {
            throw new CommonException(ExceptionCode.MY_TREATMENT_TREATMENT_INSERT_ERROR);
        }

        return MyTreatmentTrSaveRes.builder().oid(entity.getIdx())
            .schoolOid(entity.getSchoolOid()).treatment(entity.getTreatment())
            .medicineOid(entity.getMedicineOid()).build();
    }

    // 나의 처방 저장
    @Transactional
    public void saveMyTreatment(MyTreatmentSaveReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        int result = 0;

        List<SymptomLog> symptomLogList = symptomLogMapper.selectByDiaryLogOid(
            request.getDiaryLogOid());
        Set<String> symptomCategory = symptomLogList.stream().map(SymptomLog::getSympCatcode)
            .collect(Collectors.toSet());

        // 학교별 treat_no 다음 시퀀스 값 조회 (한 번만 생성하여 단일 그룹으로 저장)
        Integer treatNo = myTreatmentMapper.selectNextTreatNo(request.getSchoolOid());

        // 기초 증상계통 정보 저장 (복수 계통을 1개 맞춤처방으로 저장)
        result = myTreatmentMapper.insertSymptomCode(request.getSchoolOid(), treatNo,
            symptomCategory.stream().distinct().toList());

        if (result < 1) {
            log.error("증상 코드(symp_catecode) 저장 오류,");
            throw new CommonException(
                ExceptionCode.MY_TREATMENT_SYMPTOM_CATEGORY_INFO_INSERT_FAILED,
                HttpStatus.INTERNAL_SERVER_ERROR);
        }

        for (SymptomLog sl : symptomLogList) {

            result = myTreatmentMapper.insertSymptom(request.getSchoolOid(), treatNo,
                sl.getSymptom().split("\\(")[0]);

            if (result != 1) {
                throw new CommonException(
                    ExceptionCode.MY_TREATMENT_SYMPTOM_INFO_INSERT_FAILED);
            }
        }

        // 처치 기록 조회
        List<TreatmentLog> treatmentLogList = treatmentLogMapper.selectByDiaryLogOid(
            request.getDiaryLogOid());

        // 처치 정보 저장
        for (TreatmentLog treatmentLog : treatmentLogList) {

            // 의약품
            if (treatmentLog.getMedicineOid() != null) {

                result = myTreatmentMapper.insertMedicine(request.getSchoolOid(), treatNo,
                    treatmentLog.getMedicineOid(), treatmentLog.getTreatment());

                if (result < 1) {
                    log.error(
                        "처치 의약품 정보 저장 오류, treatmentNo: {},  medicineOid: {}, treatment: {}",
                        treatNo, treatmentLog.getMedicineOid(), treatmentLog.getMedicineOid());

                    throw new CommonException(
                        ExceptionCode.MY_TREATMENT_TREATMENT_MEDICINE_INFO_INSERT_FAILED);
                }
            } else { // Not 의약품

                result = myTreatmentMapper.insertTreatmentCode(request.getSchoolOid(), treatNo,
                    treatmentLog.getTreatCd(), treatmentLog.getTreatment());

                if (result < 1) {
                    log.error("처치 정보 저장 오류, treatmentNo: {}, treatmentCode: {}, treatment: {}",
                        treatNo, treatmentLog.getTreatCd(), treatmentLog.getTreatment());
                    throw new CommonException(
                        ExceptionCode.MY_TREATMENT_TREATMENT_INFO_INSERT_FAILED);
                }
            }
        }

        AuthenticationObject ao = (AuthenticationObject) SecurityContextHolder.getContext()
            .getAuthentication().getPrincipal();

        // 맞춤처방 등록 상태 업데이트
        diaryLogMapper.updateMyTreatmentStatus(request.getDiaryLogOid(), ao.getMember().getOid());
    }

    @Transactional
    public void removeMyTreatmentElement(int oid, int treatmentNumber, String symptomCategoryCode,
        int schoolOid) {

        log.info("맞춤 처방(나의 처방) 내 처치/증상 삭제 - oid: {}", oid);

        Mytreatment mytreatment = myTreatmentMapper.selectByOidAndTreatmentNumber(oid,
                treatmentNumber)
            .orElseThrow(() -> new CommonException(ExceptionCode.MY_TREATMENT_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(mytreatment.getSchoolOid());

//        if (!mytreatment.getSympCatcode().isEmpty()) {
//            log.error("맞춤 처방(나의 처방) 삭제 실패, 증상계통 oid로는 삭제할 수 없음 - oid: {}", oid);
//            throw new CommonException(ExceptionCode.MY_TREATMENT_SYMPTOM_CATEGORY_DELETE_NOT_ALLOW);
//        }

        int result = myTreatmentMapper.deleteMyTreatment(oid, treatmentNumber);

        if (result < 1) {
            throw new CommonException(ExceptionCode.MY_TREATMENT_DELETE_FAILED,
                HttpStatus.INTERNAL_SERVER_ERROR);
        }

        // 증상 계통 정보 삭제 체크
        Boolean valid = myTreatmentMapper.checkSymptomCategoryValid(mytreatment.getSchoolOid(),
            oid);

        if (valid == null || !valid) {
            // 직전에 삭제한 계통 정보를 삭제
            myTreatmentMapper.deleteSymptomCategory(treatmentNumber, mytreatment.getSchoolOid(),
                symptomCategoryCode);
        }
    }

    public void removeMyTreatmentList(int schoolOid, List<String> treatmentNumberList) {

        log.info("맞춤 처방(나의 처방) 목록 삭제 - treat_no 목록: {}", treatmentNumberList);

//        List<String> list = Arrays.stream(treatmentNumberList.split(",")).toList();

        for (String treatNo : treatmentNumberList) {
            List<Mytreatment> info = myTreatmentMapper.selectByTreatmentNumber(schoolOid,
                Integer.parseInt(treatNo));

            List<Integer> scOidList = info.stream().map(Mytreatment::getSchoolOid).distinct()
                .toList();

            for (int scOid : scOidList) {
                authUtils.isSchoolMemberBySchoolOid(scOid);
            }

            if (info.isEmpty()) {
                throw new CommonException(ExceptionCode.MY_TREATMENT_NOT_FOUND);
            }
        }

        int result = myTreatmentMapper.deleteList(schoolOid, treatmentNumberList);

        if (result < 1) {
            throw new CommonException(ExceptionCode.MY_TREATMENT_DELETE_FAILED,
                HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
