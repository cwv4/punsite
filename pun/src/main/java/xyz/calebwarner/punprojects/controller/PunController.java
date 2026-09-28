package xyz.calebwarner.punprojects.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import xyz.calebwarner.punprojects.model.Pun;
import xyz.calebwarner.punprojects.service.PunService;

import java.util.List;

@RestController
@RequestMapping("/api/pun")
public class PunController {

    private final PunService punService;

    public PunController(PunService punService) {
        this.punService = punService;
    }

    @GetMapping("/list/all")
    List<Pun> getAllPuns() {
        return punService.getAllPuns();
    }

    void addPun(Pun pun) {
        // No implementation
    }

}
