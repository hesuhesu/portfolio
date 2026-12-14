package com.material.vendor.dto.req;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UpdStatusVendorReq {
    private String status;  // 1 활성, 2 비활성
}
