package com.healingsam.angeljournal.user.diary.log.dto.req;

import lombok.Builder;
import lombok.Data;
import lombok.Getter;

@Data
@Builder
public class DiaryLogStatisticReq {

    private Integer schoolOid;
    private String date;
    private Boolean hasWorker;
    private Integer symptomOid;
    private Type type;

    @Getter
    public static enum Type {
        D, M, Y;
    }
}
