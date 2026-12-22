// SoulDreams (app.souldreams.founder): the owner's Cohort 0 app, on real
// nights. Release builds only, built by the CLI command (D20 Q8), signed
// under his free personal team for now (D208). THE GATE is open (head's
// message 76, C6-T: Anthropic's terms are saved): it opens on onboarding
// until the dreamer agrees, then on the journal, with recording by voice,
// Settings and Life Context, feedback, and Start Interpretation through the
// Cohort 0 server, the one deployment that holds Anthropic's key (D180). Each
// night's menu holds the export (D107, D108; R8 lets this file import it).
// The beta key comes from the owner's file through --dart-define-from-file
// (R5); with none, every call is refused. It has none of SoulDreams Dev's
// tools: no preview, no seeded sentences, no phone check, no keyboard check.
import 'package:flutter/widgets.dart';

import 'app.dart';
import 'core/flavour.dart';
import 'core/hosts.dart';
import 'core/safe_log.dart';
import 'feedback/feedback.dart';
import 'founder/founder_export.dart';
import 'journal/channel_journal_files.dart';
import 'journal/night_look.dart';
import 'journal/pages/journal_home.dart';
import 'readings/close.dart';
import 'readings/opening.dart';
import 'readings/painting.dart';
import 'readings/readings.dart';
import 'recording/connection.dart';
import 'recording/record_microphone.dart';
import 'recording/recording.dart';

void main() {
  requireFlavour(Flavour.founder);
  SafeLog.event(LogEvent.appStarted);
  const files = ChannelJournalFiles();
  // Every call goes to the Cohort 0 server (D180), with its own beta key.
  const server = Hosts.cohort0Server;
  final recording = Recording.live(
    microphone: RecordMicrophone(),
    betaKey: const String.fromEnvironment('BETA_KEY'),
    server: server,
    connection: ChannelConnection(),
  );
  final feedback = liveFeedback(betaKey: const String.fromEnvironment('BETA_KEY'), server: server);
  // Each night's calls' counts and cost kept beside it, as in Dev (head's message 34).
  final readNight = liveReading(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true, strictUsage: true);
  final openNight = liveOpening(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true, strictUsage: true);
  final reflectNight = liveReflection(betaKey: const String.fromEnvironment('BETA_KEY'), server: server, keepUsage: true, strictUsage: true);
  final painter = Painter(livePainting(betaKey: const String.fromEnvironment('BETA_KEY'), server: server));
  runApp(
    SoulDreamsApp(
      home: JournalHome(files: files, recording: recording, nightAction: const FounderExport().action, read: isRead, feedback: feedback, readNight: readNight, openNight: openNight, reflectNight: reflectNight, painter: painter),
    ),
  );
}
