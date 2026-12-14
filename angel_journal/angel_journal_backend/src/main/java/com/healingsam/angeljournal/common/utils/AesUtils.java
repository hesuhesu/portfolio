package com.healingsam.angeljournal.common.utils;

import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Base64;
import javax.crypto.Cipher;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.SecretKeySpec;

public class AesUtils {

    // AES 암호화 키 (MySQL AES_ENCRYPT와 호환)
    public static final String KEY = "ilg1004";

    /**
     * byte 배열을 hex 문자열로 변환
     */
    private static String bytesToHex(byte[] bytes) {
        StringBuilder sb = new StringBuilder();
        for (byte b : bytes) {
            sb.append(String.format("%02X", b));
        }
        return sb.toString();
    }

    /**
     * hex 문자열을 byte 배열로 변환
     */
    public static byte[] hexToBytes(String hex) {
        int len = hex.length();
        byte[] result = new byte[len / 2];
        for (int i = 0; i < len; i += 2) {
            result[i / 2] = (byte) ((Character.digit(hex.charAt(i), 16) << 4)
                + Character.digit(hex.charAt(i + 1), 16));
        }
        return result;
    }

    /**
     * 텍스트를 AES로 암호화하여 HEX 문자열로 반환 (MySQL의 HEX(AES_ENCRYPT(...))와 동일)
     *
     * @param text 암호화할 텍스트
     * @return HEX 형식의 암호화된 문자열
     */
    public static String encrypt(String text) {
        if (text == null || text.isEmpty()) {
            return null;
        }

        try {
            // 키 길이를 16바이트로 맞춤 (AES-128)
            byte[] keyBytes = new byte[16];
            byte[] origin = KEY.getBytes("UTF-8");
            System.arraycopy(origin, 0, keyBytes, 0, Math.min(origin.length, keyBytes.length));

            SecretKeySpec secretKey = new SecretKeySpec(keyBytes, "AES");

            Cipher cipher = Cipher.getInstance("AES/ECB/PKCS5Padding");
            cipher.init(Cipher.ENCRYPT_MODE, secretKey);

            byte[] encrypted = cipher.doFinal(text.getBytes("UTF-8"));

            // byte[]를 HEX 문자열로 변환 (MySQL의 HEX() 함수와 동일)
            return bytesToHex(encrypted);
        } catch (Exception e) {
            throw new RuntimeException("암호화 중 오류 발생: " + e.getMessage(), e);
        }
    }

    /**
     * HEX 형식의 암호화된 문자열을 AES로 복호화 (MySQL의 AES_DECRYPT(UNHEX(...))와 동일)
     *
     * @param hexText HEX 형식의 암호화된 문자열
     * @return 복호화된 텍스트
     */
    public static String decrypt(String hexText) {
        if (hexText == null || hexText.isEmpty()) {
            return null;
        }

        try {
            // 키 길이를 16바이트로 맞춤 (AES-128)
            byte[] keyBytes = new byte[16];
            byte[] origin = KEY.getBytes("UTF-8");
            System.arraycopy(origin, 0, keyBytes, 0, Math.min(origin.length, keyBytes.length));

            SecretKeySpec secretKey = new SecretKeySpec(keyBytes, "AES");

            Cipher cipher = Cipher.getInstance("AES/ECB/PKCS5Padding");
            cipher.init(Cipher.DECRYPT_MODE, secretKey);

            byte[] decrypted = cipher.doFinal(hexToBytes(hexText));

            return new String(decrypted, "UTF-8");
        } catch (Exception e) {
            throw new RuntimeException("복호화 중 오류 발생: " + e.getMessage(), e);
        }
    }

    public static String decrypt(String hexText, String encryptKey) {
        try {

            byte[] cipherData = Base64.getDecoder().decode(hexText);

            // "Salted__" (8 bytes) + salt(8 bytes) = 16 bytes header
            byte[] salt = Arrays.copyOfRange(cipherData, 8, 16);
            byte[] encrypted = Arrays.copyOfRange(cipherData, 16, cipherData.length);

            // Generate key & IV from password + salt (OpenSSL EVP_BytesToKey)
            byte[][] keyAndIV = EVP_BytesToKey(encryptKey.getBytes(StandardCharsets.UTF_8), salt,
                32,
                16);
            byte[] key = keyAndIV[0];
            byte[] iv = keyAndIV[1];

            Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");
            cipher.init(Cipher.DECRYPT_MODE, new SecretKeySpec(key, "AES"),
                new IvParameterSpec(iv));

            byte[] decrypted = cipher.doFinal(encrypted);
            return new String(decrypted, StandardCharsets.UTF_8);
        } catch (Exception e) {
            throw new RuntimeException("복호화 중 오류 발생: " + e.getMessage(), e);

        }

    }

    private static byte[][] EVP_BytesToKey(byte[] password, byte[] salt, int keyLength,
        int ivLength) throws Exception {
        final int digestLength = 16;
        byte[] derived = new byte[keyLength + ivLength];
        byte[] block = null;
        int derivedLength = 0;

        java.security.MessageDigest md = java.security.MessageDigest.getInstance("MD5");

        while (derivedLength < derived.length) {
            if (block != null) {
                md.update(block);
            }
            md.update(password);
            md.update(salt);
            block = md.digest();

            int blockLength = Math.min(block.length, derived.length - derivedLength);
            System.arraycopy(block, 0, derived, derivedLength, blockLength);
            derivedLength += blockLength;
        }

        byte[] key = Arrays.copyOfRange(derived, 0, keyLength);
        byte[] iv = Arrays.copyOfRange(derived, keyLength, keyLength + ivLength);

        return new byte[][]{key, iv};
    }
}
