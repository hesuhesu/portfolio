package com.straumann.user.auth.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class MasterExcelRowRes {
    private int totalRows;
    private int salesUserInsertedCount;
    private int salesUserUpdatedCount;
    private int vendorInsertedCount;
    private int vendorUpdatedCount;
    private int userAccountInsertedCount;
}
