package com.hanahearing.config;

import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.autoconfigure.condition.ConditionalOnClass;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.lang.reflect.Method;

@Configuration
@Slf4j
public class WebSocketBufferConfig {

    private static final String WS_CONTAINER_FACTORY_BEAN =
            "org.springframework.web.socket.server.standard.ServletServerContainerFactoryBean";

    @Bean
    @ConditionalOnClass(name = WS_CONTAINER_FACTORY_BEAN)
    public Object createWebSocketContainer() {
        try {
            Class<?> clazz = Class.forName(WS_CONTAINER_FACTORY_BEAN);
            Object container = clazz.getDeclaredConstructor().newInstance();
            invokeSetterIfPresent(
                    clazz,
                    container,
                    "setMaxTextMessageBufferSize",
                    65536,
                    int.class,
                    Integer.class
            );
            invokeSetterIfPresent(
                    clazz,
                    container,
                    "setMaxBinaryMessageBufferSize",
                    65536,
                    int.class,
                    Integer.class
            );
            // 장시간 상담 — 오디오 전송이 잠깐 끊겨도 WS가 바로 닫히지 않도록 여유(2시간)
            invokeSetterIfPresent(
                    clazz,
                    container,
                    "setMaxSessionIdleTimeout",
                    7_200_000L,
                    long.class,
                    Long.class
            );
            return container;
        } catch (Exception e) {
            throw new IllegalStateException("Failed to initialize WebSocket container buffer config", e);
        }
    }

    private void invokeSetterIfPresent(
            Class<?> clazz,
            Object target,
            String methodName,
            Object value,
            Class<?>... candidateParamTypes
    ) {
        for (Class<?> paramType : candidateParamTypes) {
            try {
                Method method = clazz.getMethod(methodName, paramType);
                method.invoke(target, value);
                return;
            } catch (NoSuchMethodException ignored) {
                // 다른 시그니처 후보를 이어서 탐색
            } catch (Exception e) {
                throw new IllegalStateException(
                        "Failed to invoke " + methodName + " on " + clazz.getName(),
                        e
                );
            }
        }
        log.warn("WebSocket container method not found: {}.{}", clazz.getSimpleName(), methodName);
    }
}
