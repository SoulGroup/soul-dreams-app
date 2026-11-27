// The one field style (D173), as every input's test checks it: filled with
// `color.field`, the words and cursor in `color.field.text`, the hint in the
// button type in `color.text.placeholder`, the typing field's padding and
// one edge at rest and focused.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:souldreams/design/palette.dart';
import 'package:souldreams/design/stand_ins.dart';
import 'package:souldreams/design/tokens.g.dart';

/// [field]'s TextField has the shared style in [p]; [edge] and [radius] are
/// a field's own where an earlier decision set them, [face] the mirror's.
void expectSharedField(
  WidgetTester tester,
  Finder field,
  Palette p, {
  Color? edge,
  double radius = Spacing.radius,
  TextStyle Function(Color)? face,
  String reason = '',
}) {
  final f = tester.widget<TextField>(find.descendant(of: field, matching: find.byType(TextField), matchRoot: true));
  final d = f.decoration!;
  expect(d.filled, isTrue, reason: reason);
  expect(d.fillColor, p.field, reason: reason);
  expect(f.style, face == null ? TypeRoles.voiceDreamer.style(p.fieldText) : face(p.fieldText), reason: reason);
  expect(f.cursorColor, p.fieldText, reason: reason);
  expect(d.hintStyle, TypeRoles.button.style(p.placeholder), reason: reason);
  expect(d.contentPadding, StandIns.fieldPadding, reason: reason);
  for (final b in [d.border, d.enabledBorder, d.focusedBorder]) {
    expect(b, isA<OutlineInputBorder>(), reason: reason);
    final o = b! as OutlineInputBorder;
    expect(o.borderSide.color, edge ?? p.fieldBorder, reason: reason);
    expect(o.borderRadius, BorderRadius.circular(radius), reason: reason);
  }
}
