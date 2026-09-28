package xyz.calebwarner.punprojects.data;

import xyz.calebwarner.punprojects.model.Pun;

import java.util.List;

public interface PunRepository {

    Pun getPunById(Long id);

    List<Pun> getAllPuns();

}
