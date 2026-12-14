package com.hanahearing.common;

import static com.hanahearing.common.CaffeineCacheManager.authCodeCache;
import static com.hanahearing.common.CaffeineCacheManager.authUUIDCache;

import java.util.Random;


public class AuthCodeManager {

	public static String generateRandomCode() {
		StringBuilder code = new StringBuilder();
		Random random = new Random();

		for (int i = 0; i < 6; i++) {
			int digit = random.nextInt(10); // 0부터 9까지
			code.append(digit);
		}

		return code.toString();
	}

	public static void saveAuthCodeInCache(String email, String authCode) {
		authCodeCache.put(email, authCode);
	}

	public static boolean verifyAuthCodeInCache(String email, String authCode) {
		String cachedCode = authCodeCache.getIfPresent(email);
		if (cachedCode != null && cachedCode.equals(authCode)) {
			authCodeCache.invalidate(email); /// 일치하면 캐시에서 제거
			return true;
		}
		return false;
	}

	public static void saveAuthUUIDInCache(String email, String uuid) {
		authUUIDCache.put(email, uuid);
	}

	public static boolean verifyAuthUUIDInCache(String email, String uuid) {
		String cachedUUID = authUUIDCache.getIfPresent(email);
		if (cachedUUID != null && cachedUUID.equals(uuid)) {
			authUUIDCache.invalidate(email);
			return true;
		}
		return false;
	}
}
