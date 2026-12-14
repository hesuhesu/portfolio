package com.hanahearing.returns.mapper;

import com.hanahearing.returns.dto.model.ReturnsData;
import com.hanahearing.returns.dto.model.ReturnsDetailItemData;
import com.hanahearing.returns.dto.request.GetReturnsReq;
import com.hanahearing.returns.dto.request.InsertReturnsReq;
import com.hanahearing.returns.dto.request.UpdateReturnsReq;
import com.hanahearing.returns.dto.response.GetReturnsDetailRes;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface ReturnsMapper {

	Long insertReturns(InsertReturnsReq req);

	Long insertReturnsItem(InsertReturnsReq req);

	GetReturnsDetailRes getReturnsDetail(Long returnsId);

	List<ReturnsData> getReturns(GetReturnsReq req);

	Long getReturnsCount(GetReturnsReq req);

	Long updateReturnsStatus(UpdateReturnsReq req);

	ReturnsDetailItemData getReturnsInventory(Long inventoryId);

	Long updateReturnsBankTransferInquiryCode(Long returnsId, String bankTransferInquiryCode);

	Long findActiveReturnsByOrdersItemId(Long ordersItemId);
}
