package com.healingsam.angeljournal.user.student.dto.res;

import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentBatchSaveRes {
    private Integer total;

    private Integer registeredCount;

    private Integer skippedCount;

    private List<StudentSkippedRes> skippedList;
}

