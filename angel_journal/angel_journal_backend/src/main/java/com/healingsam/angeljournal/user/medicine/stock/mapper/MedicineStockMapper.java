package com.healingsam.angeljournal.user.medicine.stock.mapper;

import com.healingsam.angeljournal.user.domain.MedStock;
import com.healingsam.angeljournal.user.medicine.stock.dto.req.MedicineStockReq;
import com.healingsam.angeljournal.user.medicine.stock.dto.req.MedicineStockSaveReq.StockType;
import com.healingsam.angeljournal.user.medicine.stock.dto.req.MedicineUsingHistoryReq;
import com.healingsam.angeljournal.user.medicine.stock.dto.res.MedicineStockRes;
import com.healingsam.angeljournal.user.medicine.stock.dto.res.MedicineUsingHistoryRes;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface MedicineStockMapper {

    List<MedicineStockRes> selectStockList(MedicineStockReq medicineStockReq);

    List<MedicineUsingHistoryRes> selectMedicineUsingHistory(
        MedicineUsingHistoryReq medicineUsingHistoryReq);

    Optional<MedStock> selectByOid(int idx);

    List<MedStock> selectCorrectionList(String type, int schoolOid, Integer medicineOid);

    int insertStock(MedStock medStock);

    int updateStock(MedStock medStock);

    int setDeleteByOid(int oid, int memberOid);
}
