package com.healingsam.angeljournal.user.domain;


import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.user.diary.log.enums.MoveType;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class DiaryLogMoveLog {

    private Long oid;

    private Integer startDiaryLogOid;

    private Integer endDiaryLogOid;

    private String startDate;

    private String endDate;

    private MoveType type;

    private Integer memberOid;

    private YN isRollback;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;
}
