package xyz.calebwarner.punprojects.model;

import org.junit.jupiter.api.Test;

import java.util.Objects;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

class PunTest {

    @Test
    void punClassExists() {
        Pun pun = new Pun();
        assertNotNull(pun);
    }

    @Test
    void punConstructor_returnsNewPun() {
        String punString = "This is clearly a pun";
        Pun pun = new Pun(punString);
        assertEquals(punString, pun.getPunString());
    }

    @Test
    void setString_setsTheString() {
        String punString = "This is clearly a pun";
        Pun pun = new Pun();
        pun.setPunString("This is clearly a pun");
        assertEquals(punString, pun.getPunString());
    }

    @Test
    void setString_overwritesConstructorString() {
        String punString = "This is clearly another pun";
        Pun pun = new Pun("This is clearly a pun");
        pun.setPunString(punString);
        assertEquals(punString, pun.getPunString());
    }

    @Test
    void getString_getsTheString() {
        String punString = "This is clearly a pun";
        Pun pun = new Pun(punString);
        String getString = pun.getPunString();
        assertEquals(punString, getString);
    }

    @Test
    void punEquals_checksPunString() {
        String punString = "This is clearly a pun";
        Pun pun1 = new Pun(punString);
        Pun pun2 = new Pun(punString);
        assertEquals(pun1, pun2);
    }

    @Test
    void hashCode_returnsPunStringHashCode() {
        Pun pun = new Pun("This is clearly a pun");
        int hash = Objects.hashCode("This is clearly a pun");
        assertEquals(hash, pun.hashCode());
    }

    @Test
    void hashCode_isDifferentForDifferentStrings() {
        Pun pun1 = new Pun("This is clearly a pun");
        Pun pun2 = new Pun("This is clearly another pun");
        assertNotEquals(pun1.hashCode(), pun2.hashCode());
    }

    @Test
    void hashCode_isSameForSameStrings() {
        Pun pun1 = new Pun("This is clearly a pun");
        Pun pun2 = new Pun("This is clearly a pun");
        assertEquals(pun1.hashCode(), pun2.hashCode());
    }

    @Test
    void toString_returnsPunString() {
        Pun pun = new Pun("This is clearly a pun");
        String punString = pun.toString();
        assertEquals(pun.getPunString(), punString);
    }
}
