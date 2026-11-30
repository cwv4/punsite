package com.vertafore.punapp.http;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import xyz.calebwarner.pun.PunService;

import java.util.List;

@RestController
public class PunController {

    private final PunService punService;

    public PunController(PunService punService) {
        this.punService = punService;
    }

    @GetMapping("/api/pun/all")
    public List<String> getAllPuns() {
        return punService.getAllPuns();
    }
}
