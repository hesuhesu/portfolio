package com.hanahearing.common;

import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;
import java.time.Duration;

public class CaffeineCacheManager {

	public static final Cache<String, String> authCodeCache = Caffeine.newBuilder()
			.expireAfterWrite(Duration.ofMinutes(5))
			.build();

	public static final Cache<String, String> authUUIDCache = Caffeine.newBuilder()
			.expireAfterWrite(Duration.ofMinutes(10))
			.build();

	public static final Cache<String, String> bankAccessTokenCache = Caffeine.newBuilder()
			.expireAfterWrite(Duration.ofDays(1))
			.maximumSize(10)
			.build();
}
