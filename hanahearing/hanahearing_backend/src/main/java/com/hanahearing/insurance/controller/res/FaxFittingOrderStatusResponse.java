package com.hanahearing.insurance.controller.res;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 팩스 적합차수 상태 조회 응답
 */
@Data
@Builder
public class FaxFittingOrderStatusResponse {
    private String sendKey;
    private Integer fittingOrder;
    private String status;
    private LocalDateTime transmittedAt;
}