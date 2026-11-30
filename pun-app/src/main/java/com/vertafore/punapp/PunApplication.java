package com.vertafore.punapp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class PunApplication {

    private PunApplication() {
        // Do not instantiate
    }

    static void main(String[] args) {
        SpringApplication.run(PunApplication.class, args);
    }

}
