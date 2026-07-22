package com.jldnjs.voccoreservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@EnableJpaAuditing
@SpringBootApplication
public class VocCoreServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(VocCoreServiceApplication.class, args);
	}

}
