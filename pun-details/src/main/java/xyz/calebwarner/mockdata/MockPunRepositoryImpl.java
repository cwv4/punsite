package xyz.calebwarner.mockdata;

import xyz.calebwarner.pun.Pun;
import xyz.calebwarner.pun.PunRepository;

import java.util.List;

public class MockPunRepositoryImpl implements PunRepository {

    @Override
    public List<Pun> getAllPuns() {
        return List.of(
                new Pun("I would tell you a construction pun, but I'm still working on it."),
                new Pun("I used to be a baker, but I couldn't make enough dough."),
                new Pun("I'm reading a book about anti-gravity. It's impossible to put down."),
                new Pun("I only know 25 letters of the alphabet. I don't know y."),
                new Pun("Did you hear about the mathematician who's afraid of negative numbers? He'll stop at nothing to avoid them."),
                new Pun("I got a job at a calendar factory, but I got fired for taking a couple of days off."),
                new Pun("The scarecrow won an award because he was outstanding in his field."),
                new Pun("I used to play piano by ear, but now I use my hands."),
                new Pun("I wasn't originally going to get a brain transplant, but then I changed my mind."),
                new Pun("Time flies like an arrow. Fruit flies like a banana.")
        );
    }
}
