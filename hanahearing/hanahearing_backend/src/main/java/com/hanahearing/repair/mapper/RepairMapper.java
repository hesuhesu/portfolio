package com.hanahearing.repair.mapper;

import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import com.hanahearing.repair.dto.model.RepairCardData;
import com.hanahearing.repair.dto.model.RepairFileData;
import com.hanahearing.repair.dto.model.RepairListItemData;
import com.hanahearing.repair.dto.request.GetRepairListReq;
import com.hanahearing.repair.dto.request.InsertRepairReq;
import com.hanahearing.repair.dto.request.UpdateRepairReq;
import com.hanahearing.repair.dto.response.GetRepairDetailRes;
import com.hanahearing.van.dto.model.PaymentItemData;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface RepairMapper {

	List<RepairCardData> getRepairForCustomerMiddleCard(GetCustomerMiddleCardReq req);

	List<RepairListItemData> getRepairList(GetRepairListReq req);

	Long getRepairListCount(GetRepairListReq req);

	GetRepairDetailRes getRepairDetail(Long repairId);

	Long insertRepair(InsertRepairReq req);

	Long updateRepair(UpdateRepairReq req);

	Long updateRepairPaymentInfo(Long repairId, Double repairPrice, Long salesPurchaseHistoryId);

	List<PaymentItemData> getRepairPaymentItemByRepairId(Long repairId);

	Long updateRepairCancelInfo(Long repairId);

	Long updateRepairDeliverSignature(Long repairId, String url, String key, String orgName);

	Long updateRepairDeliver(Long repairId, boolean deliverFlag);

	RepairFileData getRepairDeliverByRepairId(Long repairId);

	Long deleteRepairDeliver(Long repairId);

	Long updateRepairReceiptSignature(Long repairId, String url, String key, String orgName);

	Long updateRepairReceipt(Long repairId, boolean receiptFlag);

	RepairFileData getRepairReceiptByRepairId(Long repairId);

	Long deleteRepairReceipt(Long repairId);
}
