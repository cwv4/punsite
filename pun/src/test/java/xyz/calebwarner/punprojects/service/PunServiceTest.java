package xyz.calebwarner.punprojects.service;

import org.junit.jupiter.api.Test;
import xyz.calebwarner.punprojects.model.Pun;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

class PunServiceTest {

    @Test
    void punServiceClassExists() {
        PunService punService = new PunService();
        assertNotNull(punService);
    }
}
