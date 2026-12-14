package com.hanahearing.common.utils;

import lombok.extern.slf4j.Slf4j;
import org.apache.commons.net.ftp.FTPClient;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Slf4j
@Component
public class BarobilFax {
    @Value("${barobilfax.ftp.url}")
    private String ftpUrl;

    @Value("${barobilfax.ftp.id}")
    private String ftpId;

    @Value("${barobilfax.ftp.pw}")
    private String ftpPw;

    @Value("${barobilfax.ftp.port}")
    private int port;

    public FTPClient get() throws IOException{
        FTPClient client = new FTPClient();
        client.setControlEncoding("UTF-8");
        client.connect(ftpUrl, port);
        client.login(ftpId, ftpPw);
        client.setFileType(FTPClient.BINARY_FILE_TYPE); // 파일 깨짐 방지
        client.enterLocalPassiveMode(); // Passive 모드 설정
        return client;
    }
}
