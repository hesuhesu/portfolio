package com.hanahearing.common.utils;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.util.StringUtils;

/**
 * AESEncryptUtils 수동 확인용 테스트. PLAIN_TEXT / DECRYPT_CIPHER_TEXT 를 바꾼 뒤 IDE에서 실행하면 콘솔에 enc·dec 결과가
 * 출력됩니다. 둘 중 하나 이상만 채우면 됩니다.
 */
class AESEncryptUtilsTest {

	/**
	 * application-test.yml 의 encrypt.aes128.secret.key 와 동일. 운영용 암호문을 만들 때는 운 서버의
	 * ENCRYPT_AES128_SECRET_KEY 평문과 반드시 일치시키세요.
	 */
	private static final String SECRET_KEY = "sH5ov4QL1PjUcb+VMHvtBi8wIrrURP/v";

	// 암호화 후 라운드트립 검증할 평문 (안 쓰면 빈 문자열)
	private static final String PLAIN_TEXT = "hanahearing13h";

	// 복호화만 할 Base64 암호문 (안 쓰면 빈 문자열)
	private static final String DECRYPT_CIPHER_TEXT = "zDj/gbNIprRpt7TEdO43yYBBOYyWKCUG6H1C4hXE6XFb2W6tGfBXy4vP0JvMrlmv";

	private AESEncryptUtils aesEncryptUtils;

	@BeforeEach
	void setUp() {
		aesEncryptUtils = new AESEncryptUtils();
		ReflectionTestUtils.setField(aesEncryptUtils, "secretKey", SECRET_KEY);
	}

	@Test
	void manual_encAndDec_콘솔출력() {
		boolean ran = false;

		if (StringUtils.hasText(PLAIN_TEXT)) {
			ran = true;
			String plain = PLAIN_TEXT.trim();
			String encrypted = aesEncryptUtils.encrypt(plain);
			String decrypted = aesEncryptUtils.decrypt(encrypted);

			System.out.println("--- 평문 → 암호화 → 복호화 ---");
			System.out.println("plain : " + plain);
			System.out.println("enc   : " + encrypted);
			System.out.println("dec   : " + decrypted);

			assertEquals(plain, decrypted);
		}

		if (StringUtils.hasText(DECRYPT_CIPHER_TEXT)) {
			ran = true;
			String cipher = DECRYPT_CIPHER_TEXT.trim();
			String decryptedFromCipher = aesEncryptUtils.decrypt(cipher);

			System.out.println("--- 지정 암호문 복호화 ---");
			System.out.println("cipher: " + cipher);
			System.out.println("dec   : " + decryptedFromCipher);
		}

		assertTrue(ran, "PLAIN_TEXT 또는 DECRYPT_CIPHER_TEXT 중 하나 이상 채운 뒤 실행하세요.");
	}
}
