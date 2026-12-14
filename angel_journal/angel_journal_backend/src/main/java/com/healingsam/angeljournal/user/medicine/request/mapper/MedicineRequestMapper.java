package com.healingsam.angeljournal.user.medicine.request.mapper;

import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.user.domain.MedicineRequest;
import com.healingsam.angeljournal.user.medicine.request.dto.req.MedicineRequestModifyReq;
import com.healingsam.angeljournal.user.medicine.request.dto.res.MedicineRequestDetailRes;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface MedicineRequestMapper {

    int insertMedicineRequest(MedicineRequest medicineRequest);

    List<MedicineRequestDetailRes> selectMedicineRequestList(
        Integer schoolOid, @Param("page") PaginationReq paginationReq);

    int updateMedicineRequest(MedicineRequest medicineRequest);
}
