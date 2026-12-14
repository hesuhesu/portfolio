package com.hanahearing.common.utils;

import com.hanahearing.exception.CommonException;
import java.util.Base64;
import javax.crypto.Cipher;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
@Slf4j
public class AESEncryptUtils {

    @Value("${encrypt.aes128.secret.key}")
    private String secretKey;

    public String encrypt(String text) {

//        log.info("암호화 시작: {}", text);

        String ekey = secretKey.substring(0, 16); // skey(SECRET_KEY)의 앞 16 Bytes를 암복호화KEY로 사용
        String iv = secretKey.substring(16, 32); // skey 의 뒤 16 Bytes 를 iv로 사용

        try {
            SecretKeySpec sspec = new SecretKeySpec(ekey.getBytes("UTF-8"), "AES");
            IvParameterSpec vspec = new IvParameterSpec(iv.getBytes("UTF-8"));

            Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");
            cipher.init(Cipher.ENCRYPT_MODE, sspec, vspec);

            byte[] rbytes = cipher.doFinal(text.getBytes("UTF-8"));

            String result = Base64.getEncoder().encodeToString(rbytes);

//            log.info("암호화 성공: {}", result);

            return result;
        } catch (Exception e) {
            e.printStackTrace();
            throw new CommonException("0000", "암호화에 실패하였습니다.");
        }
    }

    public String decrypt(String text) {

//        log.info("복호화 시작: {}", text);

        try {
            // 1. 키/IV 분리
            String ekey = secretKey.substring(0, 16);   // 앞 16자 = 키
            String iv = secretKey.substring(16, 32);    // 뒤 16자 = IV

            // 2. 키/IV 스펙 생성
            SecretKeySpec skeyspec = new SecretKeySpec(ekey.getBytes("UTF-8"), "AES");
            IvParameterSpec ivspec = new IvParameterSpec(iv.getBytes("UTF-8"));

            // 3. Cipher 생성 및 초기화
            Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");
            cipher.init(Cipher.DECRYPT_MODE, skeyspec, ivspec);

            // 4. Base64 디코드 후 복호화
            byte[] decodedInput = Base64.getDecoder().decode(text);
            byte[] output = cipher.doFinal(decodedInput);

            // 5. 문자열 반환
            String result = new String(output, "UTF-8");

//            log.info("복호화 성공: {}", result);

            return result;
        } catch (Exception e) {
            e.printStackTrace();
            throw new CommonException("0000", "복호화에 실패하였습니다.");
        }
    }
}
