package com.hanahearing.orders.dto.res;

import com.hanahearing.orders.dto.FindOrdersData;
import com.hanahearing.orders.dto.req.FindOrdersReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.List;

import static com.hanahearing.common.utils.StringProcessingUtils.getOrdersExplain;

@Data
@AllArgsConstructor
@Builder
public class FindOrdersRes {
    @Schema(description = "목록 리스트", example = "")
    private List<FindOrdersData> findOrdersDataList;

    @Schema(description = "총 개수", example = "")
    private int totalSize;

    public static FindOrdersRes adjustmentFiled(FindOrdersReq req, int totalSize, List<FindOrdersData> findOrdersDataList){
        for(int i = 0; i < findOrdersDataList.size(); i++){
            FindOrdersData findOrdersData = findOrdersDataList.get(i);
            findOrdersData.setIndex(req.getOffset() + i + 1);
            findOrdersData.setOrdersStatusDetail(getOrdersExplain(findOrdersData.getStatus()));
        }
        return FindOrdersRes.builder()
                .findOrdersDataList(findOrdersDataList)
                .totalSize(totalSize)
                .build();
    }
}
