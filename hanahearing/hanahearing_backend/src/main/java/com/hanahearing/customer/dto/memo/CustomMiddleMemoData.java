package com.hanahearing.customer.dto.memo;

import com.hanahearing.customer.dto.middle.CustomerMiddleCardCommon;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.RequiredArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@RequiredArgsConstructor
@Builder
public class CustomMiddleMemoData implements CustomerMiddleCardCommon {
    private Long memoId;
    private LocalDate date;
    private LocalDateTime dateTime;
    private String memo;
    private Long customerId;
    private String customerName;
    private LocalDateTime createdAt;
    private Long managerId;
    private String managerName;
    private Long franchiseId;
    private String franchiseName;
    private LocalDateTime updatedAt;
    private Boolean isCheck;
    @Override
    public LocalDateTime getDateForSort() {
        // 병합 카드 정렬은 "등록일시" 기준.
        // createdAt이 없을 때만 하위 호환으로 date/updatedAt 사용.
        if (createdAt != null) {
            return createdAt;
        }
        if (date != null) {
            return date.atStartOfDay();
        }
        return updatedAt;
    }
}
