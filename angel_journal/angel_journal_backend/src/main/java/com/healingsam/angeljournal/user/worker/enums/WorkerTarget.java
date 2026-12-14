package com.healingsam.angeljournal.user.worker.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum WorkerTarget {
    CARE("요보호"), CAUTION("주의사항"), HEALTH_MEMO("건강상태");

    private final String desc;
}
