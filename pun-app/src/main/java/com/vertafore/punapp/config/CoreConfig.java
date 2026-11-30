package com.vertafore.punapp.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import xyz.calebwarner.mockdata.MockPunRepositoryImpl;
import xyz.calebwarner.pun.PunRepository;
import xyz.calebwarner.pun.PunService;

@Configuration
public class CoreConfig {

    @Bean
    public PunRepository getPunRepository() {
        return new MockPunRepositoryImpl();
    }

    @Bean
    public PunService getPunService() {
        return new PunService(getPunRepository());
    }
}
