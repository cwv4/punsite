/*
 *  Copyright 2025 Vertafore, Inc.   All rights reserved.
 *
 *  Disclaimers:
 *   This software is provided "as is," without warranty of any kind, express or
 *   implied, including but not limited to the warranties of merchantability,
 *   fitness for a particular purpose and non-infringement.  This source code
 *   should not be relied upon as the sole basis for solving a problem whose
 *   incorrect solution could result in injury to person or property. In no
 *   event shall the author or contributors be held liable for any damages
 *   arising in any way from the use of this software. The entire risk as to the
 *   results and performance of this source code is assumed by the user.
 *
 *   Permission is granted to use this software for internal use only, subject
 *   to the following restrictions:
 *     1.  This source code MUST retain the above copyright notice, disclaimer,
 *         and this list of conditions.
 *     2.  This source code may be used ONLY within the scope of the original
 *         agreement under which this source code was provided and may not be
 *         distributed to any third party without the express written consent of
 *         Vertafore, Inc.
 *     3.  This source code along with all obligations and rights under the
 *         original License Agreement may not be assigned to any third party
 *         without the expressed written consent of Vertafore, Inc., except that
 *         assignment may be made to a  successor to the business or
 *         substantially all of its assets. All parties bind their successors,
 *         executors, administrators, and assignees to all covenants of this
 *         Agreement.
 *
 *   All advertising materials mentioning features or use of this software must
 *   display the following acknowledgment:
 *
 *     Trademark Disclaimer:
 *     All patent, copyright, trademark and other intellectual property rights
 *     included in the source code are owned exclusively by Vertafore, Inc.
 */

package xyz.calebwarner.punprojects.data;

import org.springframework.stereotype.Repository;
import xyz.calebwarner.punprojects.model.Pun;

import java.util.List;

@Repository
public class PunRepositoryImpl implements PunRepository {

    @Override
    public Pun getPunById(Long id) {
        return new Pun("This is clearly a pun");
    }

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
