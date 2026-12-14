package com.healingsam.angeljournal.common.annotation;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * Rate Limiting을 적용할 메서드에 사용하는 어노테이션
 */
@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface RateLimited {
    /**
     * 최대 요청 수 (기본값: 10)
     */
    int maxRequests() default 10;

    /**
     * 시간 윈도우 (초, 기본값: 60)
     */
    long timeWindow() default 60;
}
