package com.healingsam.angeljournal.owner.adminsettings.medicine.request.service;

import com.healingsam.angeljournal.owner.adminsettings.medicine.request.dto.req.MedicineRequestManagementReq;
import com.healingsam.angeljournal.owner.adminsettings.medicine.request.dto.res.MedicineRequestManagementRes;
import com.healingsam.angeljournal.owner.adminsettings.medicine.request.mapper.AdminMedicineRequestMapper;
import com.healingsam.angeljournal.user.domain.MedicineRequest;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Service
@RequiredArgsConstructor
public class AdminMedicineRequestService {

    private final AdminMedicineRequestMapper adminMedicineRequestMapper;

    // 약품 등록요청 관리 목록 조회
    public List<MedicineRequestManagementRes> findMedicineRequestManagementList(
        MedicineRequestManagementReq request) {

        return adminMedicineRequestMapper.selectMedicineRequestManagementList(request);
    }

    // 약품 등록요청 관리 진행사항 변경
    public MedicineRequest modifyMedicineRequestManagementState(int oid, int state) {

        MedicineRequest medicineRequest = adminMedicineRequestMapper.selectByOid(oid)
            .orElseThrow(() -> new CommonException(
                ExceptionCode.MEDICINE_REQUEST_NOT_FOUND));

        medicineRequest.setState(state);

        adminMedicineRequestMapper.updateMedicineRequestState(oid, state);

        return medicineRequest;
    }
}
