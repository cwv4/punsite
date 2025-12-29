package xyz.calebwarner.punprojects.model;

import org.junit.jupiter.api.Test;

import java.util.Objects;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

class PunTest {

    @Test
    void punClassExists() {
        Pun pun = new Pun("");
        assertNotNull(pun);
    }

    @Test
    void punConstructor_returnsNewPun() {
        String punString = "This is clearly a pun";
        Pun pun = new Pun(punString);
        assertEquals(punString, pun.punString());
    }

    @Test
    void getString_getsTheString() {
        String punString = "This is clearly a pun";
        Pun pun = new Pun(punString);
        String getString = pun.punString();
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
    void toString_returnsPunRepresentation() {
        String expectedString = "Pun[punString=This is clearly a pun]";
        Pun pun = new Pun("This is clearly a pun");
        assertEquals(expectedString, pun.toString());
    }
}
