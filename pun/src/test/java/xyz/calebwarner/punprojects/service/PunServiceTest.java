package xyz.calebwarner.punprojects.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import xyz.calebwarner.punprojects.data.PunRepository;
import xyz.calebwarner.punprojects.model.Pun;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PunServiceTest {

    @Mock
    private PunRepository punRepository;

    @InjectMocks
    private PunService punService;

    @Test
    void punServiceClassExists() {
        assertNotNull(punService);
    }

    @Test
    void getAllPuns_notNullOrEmpty() {
        when(punRepository.getAllPuns())
                .thenReturn(List.of(new Pun("This is a pun")));

        List<Pun> puns = punService.getAllPuns();

        assertNotNull(puns);
        assertFalse(puns.isEmpty());
    }
}
