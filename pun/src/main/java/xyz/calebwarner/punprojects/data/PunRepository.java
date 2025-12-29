package xyz.calebwarner.punprojects.data;

import xyz.calebwarner.punprojects.model.Pun;

public interface PunRepository {

    Pun getPunById(Long id);

}
