package com.hanahearing.orders.kginicis.manager;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class KGInicisComponent {
    private static String KG_ACCESS_KEY;
    @Value("${kg.access.key}")
    private String kgAccessKey;
    public static String GetKgAccessKey() {
        return KG_ACCESS_KEY;
    }

    private static String KG_SECRET_KEY;
    @Value("${kg.secret.key}")
    private String kgSecretKey;
    public static String GetKgSecretKey() {
        return KG_SECRET_KEY;
    }

    private static String MID;
    @Value("${kg.server.mid}")
    private String mid;
    public static String GetMid() {
        return MID;
    }

    private static String KG_SERVER_URL;
    @Value("${kg.server.url}")
    private String kgServerUrl;
    public static String GetKgServerUrl() {
        return KG_SERVER_URL;
    }

    private static String SIGN_KEY;
    @Value("${kg.server.sign-key}")
    private String signKey;
    public static String GetSignKey() {
        return SIGN_KEY;
    }

    private static String KG_WHOLE_CANCEL_URL;
    @Value("${kg.cancel.whole.url}")
    private String kgWholeCancelUrl;
    public static String GetKgWholeCancelUrl() {
        return KG_WHOLE_CANCEL_URL;
    }

    private static String KG_PART_CANCEL_URL;
    @Value("${kg.cancel.part.url}")
    private String kgPartCancelUrl;
    public static String GetKgPartCancelUrl() {
        return KG_PART_CANCEL_URL;
    }

    @PostConstruct
    public void KGInicisValueInit(){
        KG_ACCESS_KEY = kgAccessKey;
        KG_SECRET_KEY = kgSecretKey;
        MID = mid;
        KG_SERVER_URL = kgServerUrl;
        SIGN_KEY = signKey;
        KG_WHOLE_CANCEL_URL = kgWholeCancelUrl;
        KG_PART_CANCEL_URL = kgPartCancelUrl;
    }


}
