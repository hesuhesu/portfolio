package com.healingsam.angeljournal.owner.adminsettings.medicine.request.mapper;

import com.healingsam.angeljournal.owner.adminsettings.medicine.request.dto.req.MedicineRequestManagementReq;
import com.healingsam.angeljournal.owner.adminsettings.medicine.request.dto.res.MedicineRequestManagementRes;
import com.healingsam.angeljournal.user.domain.MedicineRequest;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface AdminMedicineRequestMapper {

    Optional<MedicineRequest> selectByOid(int oid);

    List<MedicineRequestManagementRes> selectMedicineRequestManagementList(
        MedicineRequestManagementReq medicineRequestManagementReq);

    int updateMedicineRequestState(int oid, int state);
}
