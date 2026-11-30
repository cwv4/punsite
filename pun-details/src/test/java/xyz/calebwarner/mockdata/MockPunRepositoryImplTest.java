package xyz.calebwarner.mockdata;

import org.junit.jupiter.api.Test;
import xyz.calebwarner.pun.Pun;
import xyz.calebwarner.pun.PunRepository;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class MockPunRepositoryImplTest {

    PunRepository punRepository = new MockPunRepositoryImpl();

    @Test
    void getAllPuns_notNullOrEmpty() {
        List<Pun> result = punRepository.getAllPuns();
        assertThat(result)
                .isNotNull()
                .isNotEmpty();
    }
}
