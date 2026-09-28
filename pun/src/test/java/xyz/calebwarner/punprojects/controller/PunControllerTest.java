package xyz.calebwarner.punprojects.controller;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import xyz.calebwarner.punprojects.model.Pun;
import xyz.calebwarner.punprojects.service.PunService;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PunControllerTest {

    @Mock
    PunService punService;

    @InjectMocks
    PunController punController;

    @Test
    void punControllerClass_exists() {
        assertNotNull(punController);
    }

    @Test
    void getAllPuns_isNotEmpty() {
        when(punService.getAllPuns()).thenReturn(List.of(new Pun("This is a pun")));

        List<Pun> puns = punController.getAllPuns();

        assertNotNull(puns);
        assertFalse(puns.isEmpty());
    }
}
