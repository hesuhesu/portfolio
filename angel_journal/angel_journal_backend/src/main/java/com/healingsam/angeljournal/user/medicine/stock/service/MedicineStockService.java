package com.healingsam.angeljournal.user.medicine.stock.service;

import com.healingsam.angeljournal.common.utils.DateUtils;
import com.healingsam.angeljournal.common.utils.FileUtils;
import com.healingsam.angeljournal.common.utils.tenant.CustomRoutingDataSource;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.bang1004.dto.res.DrugItemRes;
import com.healingsam.angeljournal.user.bang1004.mapper.Bang1004Mapper;
import com.healingsam.angeljournal.user.domain.MedStock;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.medicine.mapper.MedicineMapper;
import com.healingsam.angeljournal.user.medicine.stock.dto.req.MedicineStockReq;
import com.healingsam.angeljournal.user.medicine.stock.dto.req.MedicineStockSaveReq;
import com.healingsam.angeljournal.user.medicine.stock.dto.req.MedicineStockSaveReq.StockType;
import com.healingsam.angeljournal.user.medicine.stock.dto.req.MedicineUsingHistoryReq;
import com.healingsam.angeljournal.user.medicine.stock.dto.res.MedicineStockRes;
import com.healingsam.angeljournal.user.medicine.stock.dto.res.MedicineUsingHistoryRes;
import com.healingsam.angeljournal.user.medicine.stock.mapper.MedicineStockMapper;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class MedicineStockService {

    private final MedicineStockMapper medicineStockMapper;
    private final Bang1004Mapper bang1004Mapper;
    private final MedicineMapper medicineMapper;
    private final SchoolMapper schoolMapper;
    private final FileUtils fileUtils;

    // 약품 현황 목록 조회
    public List<MedicineStockRes> findMedicineStcokList(MedicineStockReq request) {

        List<MedicineStockRes> medicineStockRes = medicineStockMapper.selectStockList(request);

        CustomRoutingDataSource.setTenant();

        try {
            for (MedicineStockRes res : medicineStockRes) {

                res.setStock(res.getBuy().subtract(res.getUsed()));

                // 증상 계통 세팅
                res.setSymptomCategoryCodeList(Arrays.stream(res.getSympCatcode().split(",")).toList());

                // 상세 정보 세팅
                Optional<DrugItemRes> itemFound = bang1004Mapper.selectShopItemByOid(
                    res.getBang1004ItemOid());

                if (itemFound.isEmpty()) {
                    log.error("천사방 약품 상품 데이터 없음 - oid : {}", res.getBang1004ItemOid());
                    throw new CommonException(ExceptionCode.BANG_1004_MEDICINE_ITEM_NOT_FOUND);
                }

                DrugItemRes drugItem = itemFound.get();

                res.setStoreMethod(drugItem.getStoreMethod());
                res.setEffect(drugItem.getEffect());
                res.setMaker(drugItem.getMaker());
                res.setType(drugItem.getType());
                res.setUsage(drugItem.getUsage());
            }
        } finally {
            // 천사방 DB 사용 후 메인 DB로 복원
            CustomRoutingDataSource.clear();
        }

        return medicineStockRes;
    }

    // 의약품 사용내역
    public List<MedicineUsingHistoryRes> findMedicineUsingHistoryList(
        MedicineUsingHistoryReq request) {

        medicineMapper.selectByOid2(request.getMedicineOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.MEDICINE_NOT_FOUND));

        return medicineStockMapper.selectMedicineUsingHistory(request);
    }

    // 재고보정/구매 기록
    public List<MedStock> findCorrectionList(StockType type, int schoolOid, Integer medicineOid) {
        return medicineStockMapper.selectCorrectionList(type.name(), schoolOid, medicineOid);
    }

    // 테이블 내용 엑셀 다운로드
    public byte[] downloadExcel(MedicineStockReq request) {

        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        List<MedicineStockRes> medicineStcokList = findMedicineStcokList(request);

        // 증상 계통 이름 목록 추출

        if (medicineStcokList.isEmpty()) {
            throw new CommonException(ExceptionCode.MEDICINE_STOCK_LIST_NOT_FOUND);
        }

        try {
            String fileName = "약품현황_및_재고_목록.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            Sheet sheet = workbook.getSheetAt(0); // 첫 번째 시트

            // 학교명
            sheet.getRow(2).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue("학교명 : " + school.getSchoolName());

            // 기간
            String period = "기간 : ";

            if (request.getStartDate() != null && request.getEndDate() != null
                && !request.getStartDate().isEmpty() && !request.getEndDate().isEmpty()) {
                period += request.getStartDate() + " ~ " + request.getEndDate();
            } else {
                period += "없음";
            }

            sheet.getRow(3).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(period);

            int row = 5;
            for (int i = 1; i <= medicineStcokList.size(); i++) {

                MedicineStockRes medicineStockRes = medicineStcokList.get(i - 1);

                Row currentRow = sheet.getRow(row);
                if (currentRow == null) {
                    currentRow = sheet.createRow(row);
                }

                // 윗 행 셀 스타일 복사 (입력 첫 행 제외)
                if (row > 5) {
                    for (int j = 0; j <= 10; j++) {
                        currentRow.getCell(j, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                            .setCellStyle(sheet.getRow(row - 1)
                                .getCell(j, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                                .getCellStyle());
                    }
                }

                // No
                currentRow.getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(i);

                // 약칭
                currentRow.getCell(1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(medicineStockRes.getAbbrName());

                // 약품명
                currentRow.getCell(2, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(medicineStockRes.getDrugName());

                // 사용증상
                currentRow.getCell(3, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(String.join(", ", medicineStockRes.getSymptomCategoryCodeList()));

                // 단위
                currentRow.getCell(4, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(medicineStockRes.getUnitDose());

                // 규격
                currentRow.getCell(5, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(medicineStockRes.getQttyDose());

                // 구매량
                currentRow.getCell(6, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(String.valueOf(medicineStockRes.getBuy()));

                // 사용량
                currentRow.getCell(7, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(String.valueOf(medicineStockRes.getUsed()));

                // 현재고
                currentRow.getCell(8, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(String.valueOf(medicineStockRes.getStock()));

                // 사용기한
                currentRow.getCell(9, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK).setCellValue(
                    DateUtils.convertSummaryDate(medicineStockRes.getExpireDate1()) + "/"
                        + DateUtils.convertSummaryDate(
                        medicineStockRes.getExpireDate2()));

                // 비고
                currentRow.getCell(10, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(medicineStockRes.getMemo());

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

    // 구매 or 재고보정
    public MedStock updateStock(MedicineStockSaveReq request, @AuthenticationPrincipal
    AuthenticationObject ao) {

        MedStock medStock = null;

        if (request.getIdx() != null) {

            medStock = medicineStockMapper.selectByOid(request.getIdx())
                .orElseThrow(() -> new CommonException(ExceptionCode.MEDICINE_STOCK_NOT_FOUND));

            medStock.setUpdateMemoid(ao.getMember().getOid());
            medStock.setQtty(request.getQtty());
            medStock.setDate(LocalDate.parse(request.getDate()));
            medStock.setNote(request.getNote());
            medStock.setMedicineOid(medicineMapper.selectByOid(request.getMedicineOid())
                .orElseThrow(() -> new CommonException(ExceptionCode.MEDICINE_NOT_FOUND)).getOid());

            medicineStockMapper.updateStock(medStock);
        } else {
            medStock = new MedStock();

            medStock.setMedicineOid(request.getMedicineOid());
            medStock.setDate(LocalDate.parse(request.getDate()));
            medStock.setQtty(request.getQtty());
            medStock.setNote(request.getNote());
            medStock.setRegistMemoid(ao.getMember().getOid());
            medStock.setUpdateMemoid(ao.getMember().getOid());
            medStock.setType(request.getType().name());

            medicineStockMapper.insertStock(medStock);
        }

        return medicineStockMapper.selectByOid(medStock.getIdx())
            .orElseThrow(() -> new CommonException(ExceptionCode.MEDICINE_STOCK_NOT_FOUND));
    }

    // 구매/재고보정 목록 삭제
    public void removeStockList(List<Integer> oid, AuthenticationObject ao) {

        for (int idx : oid) {
            medicineStockMapper.selectByOid(idx)
                .orElseThrow(() -> new CommonException(ExceptionCode.MEDICINE_STOCK_NOT_FOUND));

            int result = medicineStockMapper.setDeleteByOid(idx, ao.getMember().getOid());

            if (result < 1) {
                log.error("구매/재고보정 삭제 에러 - idx: {}", idx);
                throw new CommonException(ExceptionCode.MEDICINE_STOCK_DELETE_ERROR,
                    HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }
}
