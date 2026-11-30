package xyz.calebwarner.pun;

import java.util.List;

public class PunService {

    PunRepository punRepository;

    public PunService(PunRepository punRepository) {
        this.punRepository = punRepository;
    }

    public List<String> getAllPuns() {
        List<Pun> puns = this.punRepository.getAllPuns();

        return puns.stream().map(Pun::punString).toList();
    }
}
