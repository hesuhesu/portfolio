package com.hanahearing_mobile.ema.dto;

import lombok.Data;

/** EMA 음성 파일 원본명 조립용 — 앱코드 기준 센터·고객명 */
@Data
public class EmaFileNamingRow {

    private String centerName;
    private String customerName;
}
