package xyz.calebwarner.punprojects.service;

import org.springframework.stereotype.Service;
import xyz.calebwarner.punprojects.data.PunRepository;
import xyz.calebwarner.punprojects.model.Pun;

import java.util.List;

@Service
public class PunService {

    private final PunRepository punRepository;

    public PunService(PunRepository punRepository) {
        this.punRepository = punRepository;
    }

    public List<Pun> getAllPuns() {
        return punRepository.getAllPuns();
    }

}
