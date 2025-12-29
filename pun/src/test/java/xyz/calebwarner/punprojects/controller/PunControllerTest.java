package xyz.calebwarner.punprojects.controller;

import org.junit.jupiter.api.Test;
import xyz.calebwarner.punprojects.model.Pun;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

class PunControllerTest {

    PunController punController = new PunController();

    @Test
    void punControllerClass_exists() {
        assertNotNull(punController);
    }

    @Test
    void getAllPuns_isNotNull() {
        List<Pun> puns = punController.getAllPuns();

        assertNotNull(puns);
    }
}
