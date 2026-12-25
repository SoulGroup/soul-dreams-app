// Where the phone's date data is not loaded, no date is sent in another form and the opening still goes on: what
// returns is left out (journal/returning.dart). A file of its own: the data, once loaded, stays loaded in a run.
import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/journal/night.dart';
import 'package:souldreams/journal/returning.dart';

import '../fixtures.dart';

void main() {
  test('date data not loaded: nothing returns, nothing is thrown', () {
    final n = nightsFromFixtures().first.withEntries([const Told('a fox by the door')]);
    final before = Night(
      id: 'a' * 32,
      firstRecorded: DateTime.utc(2020, 9, 3, 6),
      date: (year: 2020, month: 9, day: 3),
      closes: DateTime.utc(2020, 9, 3, 20),
      lang: n.lang,
      dreams: ['a fox at the gate'],
      readings: [Reading(0, '[reading]')],
      talk: Talk(alongside: Alongside(images: ['fox'])),
    );
    expect(returningFor(n, [before]), isEmpty);
  });
}
