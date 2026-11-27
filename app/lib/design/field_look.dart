// The one field style (D173): every text input a dreamer types into is the
// typing screen's white field. Filled with `color.field`, the dreamer's words
// in the dreamer's voice in `color.field.text` (the cursor too), the hint in
// the button type in `color.text.placeholder`, the typing field's padding,
// and one edge (`color.field.border`) at rest and focused. A field keeps its
// own hint, lines, keyboard and formatters. Where a field's corners or edge
// are its own by an earlier decision (the typing screen's pill, D70; the
// Feedback box's Settings grey, D154), it passes them; and the mirror's boxes
// keep the app's face (main-path.md, The Mirror; C135-I D4).
import 'package:flutter/material.dart';

import 'palette.dart';
import 'stand_ins.dart';
import 'tokens.g.dart';

abstract final class FieldLook {
  /// The words typed: the dreamer's voice, or [face] in the field's text colour.
  static TextStyle text(Palette p, {TextStyle Function(Color)? face}) =>
      face == null ? TypeRoles.voiceDreamer.style(p.fieldText) : face(p.fieldText);

  static Color cursor(Palette p) => p.fieldText;

  static TextStyle hint(Palette p) => TypeRoles.button.style(p.placeholder);

  /// The field's edge: `color.field.border`, or [colour], round by [radius].
  static OutlineInputBorder edge(Palette p, {double radius = Spacing.radius, Color? colour}) => OutlineInputBorder(
    borderRadius: BorderRadius.circular(radius),
    borderSide: BorderSide(color: colour ?? p.fieldBorder),
  );

  static InputDecoration decoration(
    Palette p, {
    String? hint,
    int? hintMaxLines,
    Widget? prefixIcon,
    BoxConstraints? prefixIconConstraints,
    Widget? suffixIcon,
    double radius = Spacing.radius,
    Color? edgeColour,
  }) {
    final e = edge(p, radius: radius, colour: edgeColour);
    return InputDecoration(
      hintText: hint,
      hintMaxLines: hintMaxLines,
      hintStyle: FieldLook.hint(p),
      filled: true,
      fillColor: p.field,
      contentPadding: StandIns.fieldPadding,
      border: e,
      enabledBorder: e,
      focusedBorder: e,
      prefixIcon: prefixIcon,
      prefixIconConstraints: prefixIconConstraints,
      suffixIcon: suffixIcon,
    );
  }
}
