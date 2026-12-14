package com.hanahearing.config;

import com.hanahearing.common.utils.AESEncryptUtils;
import io.netty.handler.logging.LogLevel;
import io.netty.handler.ssl.SslContext;
import io.netty.handler.ssl.SslContextBuilder;
import jakarta.annotation.PostConstruct;
import java.io.IOException;
import java.security.KeyStore;
import java.security.KeyStoreException;
import java.security.NoSuchAlgorithmException;
import java.security.UnrecoverableKeyException;
import java.security.cert.CertificateException;
import java.util.Arrays;
import javax.net.ssl.KeyManagerFactory;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.env.Environment;
import org.springframework.core.io.Resource;
import org.springframework.core.io.ResourceLoader;
import org.springframework.http.client.reactive.ReactorClientHttpConnector;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.netty.http.client.HttpClient;
import reactor.netty.transport.logging.AdvancedByteBufFormat;

@Configuration
@RequiredArgsConstructor
@Slf4j
public class WebClientConfig {

	@Value("${mtls.cert.path}")
	private String certPath;

	@Value("${mtls.cert.password}")
	private String certPassword;

	private final Environment env;

	private final ResourceLoader resourceLoader;
	private final AESEncryptUtils aesEncryptUtils;

	@PostConstruct
	public void init() {
		// 복호화
		if (Arrays.asList(env.getActiveProfiles()).contains("prod")) {
			certPath = aesEncryptUtils.decrypt(certPath);
			certPassword = aesEncryptUtils.decrypt(certPassword);
		}
	}

	@Bean
	public WebClient webClient(WebClient.Builder builder)
			throws UnrecoverableKeyException, CertificateException, KeyStoreException, IOException, NoSuchAlgorithmException {
		try {
			KeyStore keyStore = KeyStore.getInstance("PKCS12");

			Resource resource = resourceLoader.getResource(certPath);
			keyStore.load(resource.getInputStream(), certPassword.toCharArray());

			KeyManagerFactory kmf = KeyManagerFactory.getInstance(
					KeyManagerFactory.getDefaultAlgorithm());
			kmf.init(keyStore, certPassword.toCharArray());

			SslContext sslContext = SslContextBuilder
					.forClient()
					.keyManager(kmf)
					.build();

			HttpClient httpClient = HttpClient.create()
					.wiretap(
							"reactor.netty.http.client.HttpClient",
							LogLevel.DEBUG,
							AdvancedByteBufFormat.TEXTUAL
					)
					.secure(ssl -> ssl.sslContext(sslContext));

			WebClient client = builder.clientConnector(new ReactorClientHttpConnector(httpClient))
					.build();

			log.info("WebClient mTls 적용 완료");

			return client;
		} catch (Exception e) {
			e.printStackTrace();
			log.error("WebClient mTls 적용 오류");
			throw e;
//			return null;
		}
	}
}