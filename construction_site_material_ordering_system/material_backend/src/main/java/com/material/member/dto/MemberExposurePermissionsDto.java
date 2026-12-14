package com.material.member.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/** account_site / account_team DB 저장 can_view_price 값 */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class MemberExposurePermissionsDto {
    private Boolean canViewPrice;
}
