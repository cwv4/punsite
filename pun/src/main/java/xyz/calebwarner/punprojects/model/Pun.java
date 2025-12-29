package xyz.calebwarner.punprojects.model;

import java.util.Objects;

public class Pun {

    private String punString;

    public Pun() {
        this.punString = "";
    }

    public Pun(String punString) {
        this.punString = punString;
    }

    public String getPunString() {
        return punString;
    }

    public void setPunString(String punString) {
        this.punString = punString;
    }

    @Override
    public String toString() {
        return punString;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Pun that = (Pun) o;
        return Objects.equals(punString, that.punString);
    }

    @Override
    public int hashCode() {
        return Objects.hashCode(
                punString
        );
    }
}
