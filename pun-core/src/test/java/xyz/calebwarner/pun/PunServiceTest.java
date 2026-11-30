package xyz.calebwarner.pun;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PunServiceTest {

    @Mock
    PunRepository punRepository;

    @InjectMocks
    PunService punService;

    @Test
    void testGetAllPuns_emptyList() {
        when(punRepository.getAllPuns()).thenReturn(List.of());

        List<String> result = punService.getAllPuns();
        assertThat(result).isEqualTo(List.of());
    }

    @Test
    void testGetAllPuns_oneItem() {
        when(punRepository.getAllPuns()).thenReturn(List.of(new Pun("This is clearly a pun")));

        List<String> result = punService.getAllPuns();
        assertThat(result).isEqualTo(List.of("This is clearly a pun"));
    }
}
