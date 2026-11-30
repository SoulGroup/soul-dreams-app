// Every host the app talks to lives here, and nowhere else (CLAUDE.md
// R10, G9): our two servers' front doors (the testers' and, for SoulDreams
// Dev and the founder's app, the Cohort 0 server's: D180) and Soniox's EU
// real-time endpoint.
abstract final class Hosts {
  /// Soniox's EU real-time transcription (technical-answers a; D69).
  static const soniox = 'wss://stt-rt.eu.soniox.com/transcribe-websocket';

  /// Our server's function URL, set after the owner's first deploy on
  /// 2026-11-13 (D71 Q17). An empty address turns recording off.
  static const server = 'https://rflalarrw3i56zqth2ynh6hbby0vquly.lambda-url.eu-north-1.on.aws/';

  /// The Cohort 0 server's function URL (D180): SoulDreams Dev's, and the
  /// founder's app's when it calls a server; the only server that may reach
  /// Anthropic's API. Set after the owner's first deploy of its stack; an
  /// empty address turns Dev's recording off.
  static const cohort0Server = 'https://u6y6pyho6er26d3ybdmozn5a2y0hfdfl.lambda-url.eu-north-1.on.aws/';
}
