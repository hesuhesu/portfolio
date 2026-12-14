package com.hanahearing.account.postpaid.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "후입금 내역 응답 DTO")
public class PostPaidListResponse {

    @Schema(description = "총 개수")
    private Long total;
    @Schema(description = "후입금 리스트")
    private List<PostpaidListData> data;

}
