package com.hanahearing;

import com.hanahearing.customer.service.callai.config.CallAiProperties;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

@SpringBootApplication
@EnableConfigurationProperties(CallAiProperties.class)
public class HanahearingApplication {

	public static void main(String[] args) {
		SpringApplication.run(HanahearingApplication.class, args);
	}

}
