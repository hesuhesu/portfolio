package com.healingsam.angeljournal;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
@EnableAsync
public class AngeljournalApplication {

	public static void main(String[] args) {
		SpringApplication.run(AngeljournalApplication.class, args);
	}

}
