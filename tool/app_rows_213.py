# The app's mutation rows as one conversation a night (D213) left them.
# app_mutations.py takes this module's [applied] after app_rows_73's: a row in
# RETIRED is dropped (the code or screen it broke is gone: the opening's
# turns, the separate reading, the close's invitations and their sends), a row
# in RENAMED keeps its break and names its test where it now stands, a row in
# EDITED breaks the same rule in the code as it now stands, NEW follows.
# Each row is (code, file in app/, old, new, test file, the test that must
# fail). A-numbers continue after A1864.

RETIRED = {
    'A752', 'A835', 'A867', 'A868', 'A869', 'A870', 'A871', 'A872', 'A874', 'A875', 'A876', 'A885',
    'A886', 'A887', 'A889', 'A890', 'A896', 'A911', 'A912', 'A913', 'A916', 'A917', 'A918',
    'A940', 'A943', 'A944', 'A975', 'A992', 'A993', 'A994', 'A995', 'A996', 'A997', 'A998', 'A999',
    'A1000', 'A1002', 'A1003', 'A1004', 'A1005', 'A1006', 'A1007', 'A1008', 'A1009', 'A1010', 'A1011', 'A1012',
    'A1013', 'A1014', 'A1015', 'A1016', 'A1017', 'A1018', 'A1019', 'A1020', 'A1021', 'A1022', 'A1023', 'A1024',
    'A1025', 'A1026', 'A1027', 'A1028', 'A1029', 'A1030', 'A1031', 'A1060', 'A1062', 'A1066', 'A1067', 'A1069',
    'A1072', 'A1076', 'A1078', 'A1079', 'A1080', 'A1081', 'A1082', 'A1083', 'A1084', 'A1085', 'A1086', 'A1087',
    'A1088', 'A1091', 'A1092', 'A1093', 'A1102', 'A1103', 'A1105', 'A1106', 'A1107', 'A1108', 'A1118', 'A1120',
    'A1121', 'A1122', 'A1207', 'A1208', 'A1209', 'A1210', 'A1211', 'A1212', 'A1213', 'A1214', 'A1215', 'A1216',
    'A1231', 'A1232', 'A1233', 'A1234', 'A1235', 'A1236', 'A1237', 'A1238', 'A1239', 'A1240', 'A1241', 'A1242',
    'A1243', 'A1244', 'A1245', 'A1246', 'A1247', 'A1248', 'A1249', 'A1250', 'A1251', 'A1252', 'A1253', 'A1254',
    'A1255', 'A1258', 'A1259', 'A1260', 'A1261', 'A1263', 'A1264', 'A1265', 'A1266', 'A1267', 'A1268', 'A1269',
    'A1270', 'A1271', 'A1272', 'A1273', 'A1274', 'A1275', 'A1276', 'A1277', 'A1280', 'A1282', 'A1283', 'A1285',
    'A1286', 'A1287', 'A1288', 'A1289', 'A1290', 'A1292', 'A1293', 'A1294', 'A1295', 'A1297', 'A1298', 'A1299',
    'A1300', 'A1301', 'A1302', 'A1308', 'A1309', 'A1310', 'A1311', 'A1312', 'A1313', 'A1315', 'A1316', 'A1317',
    'A1318', 'A1319', 'A1320', 'A1321', 'A1322', 'A1326', 'A1327', 'A1328', 'A1329', 'A1330', 'A1331', 'A1332',
    'A1333', 'A1334', 'A1335', 'A1336', 'A1337', 'A1338', 'A1339', 'A1340', 'A1341', 'A1342', 'A1343', 'A1347',
    'A1348', 'A1349', 'A1350', 'A1351', 'A1352', 'A1353', 'A1354', 'A1359', 'A1360', 'A1361', 'A1362', 'A1363',
    'A1364', 'A1365', 'A1366', 'A1367', 'A1373', 'A1374', 'A1375', 'A1376', 'A1377', 'A1389', 'A1394', 'A1395',
    'A1410', 'A1416', 'A1417', 'A1418', 'A1420', 'A1421', 'A1435', 'A1436', 'A1438', 'A1439', 'A1440', 'A1441',
    'A1444', 'A1445', 'A1446', 'A1447', 'A1454', 'A1455', 'A1457', 'A1458', 'A1466', 'A1467', 'A1468', 'A1469',
    'A1470', 'A1471', 'A1545', 'A1546', 'A1547', 'A1548', 'A1549', 'A1550', 'A1551', 'A1552', 'A1553', 'A1554',
    'A1555', 'A1556', 'A1557', 'A1558', 'A1559', 'A1560', 'A1561', 'A1562', 'A1563', 'A1564', 'A1565', 'A1566',
    'A1567', 'A1568', 'A1574', 'A1575', 'A1660', 'A1667', 'A1668', 'A1669', 'A1670', 'A1671', 'A1672', 'A1673',
    'A1674', 'A1675', 'A1676', 'A1677', 'A1678', 'A1685', 'A1686', 'A1687', 'A1688', 'A1689', 'A1690', 'A1694',
    'A1695', 'A1700', 'A1701', 'A1702', 'A1703', 'A1704', 'A1705', 'A1706', 'A1707', 'A1718', 'A1719', 'A1720',
    'A1723', 'A1724', 'A1725', 'A1726', 'A1727', 'A1730', 'A1732', 'A1733', 'A1734', 'A1735', 'A1736', 'A1737',
    'A1738', 'A1747', 'A1748', 'A1750', 'A1751', 'A1766', 'A1768', 'A1770', 'A1772', 'A1773', 'A1774', 'A1775',
    'A1776', 'A1788', 'A1789', 'A1790', 'A1801', 'A1802', 'A1803', 'A1804', 'A1805', 'A1806', 'A1807', 'A1808',
    'A1809', 'A1810', 'A1817', 'A1818', 'A1819', 'A1820', 'A1821', 'A1822', 'A1823', 'A1824', 'A1825', 'A1826',
    'A1827', 'A1828', 'A1829', 'A1830', 'A1831', 'A1832', 'A1834', 'A1835', 'A1836', 'A1837', 'A1838', 'A1839',
    'A1840', 'A1841', 'A1842', 'A1843', 'A1844', 'A1845', 'A1850',
}

RENAMED = {
    'A1125': ('test/journal/night_test.dart',
     'every version-4 night reads whole and saves as '
     'version 7'),
    'A1127': ('test/journal/night_test.dart',
     'every version-4 night reads whole and saves as '
     'version 7'),
    'A1128': ('test/journal/night_test.dart',
     'every version-4 night reads whole and saves as '
     'version 7'),
    'A1459': ('test/readings/correction_test.dart',
     'empty, or with whitespace at an edge, is '
     'no anchor'),
    'A1460': ('test/readings/correction_test.dart',
     'the phrase is plain words: nothing in it is a pattern'),
    'A1461': ('test/readings/correction_test.dart',
     'found exactly once, whitespace runs matching whitespace runs'),
    'A1462': ('test/readings/correction_test.dart',
     'a start: never the first character, only after whitespace'),
    'A1463': ('test/readings/correction_test.dart',
     'found twice, overlapping included, is not found'),
    'A1464': ('test/readings/correction_test.dart',
     'found twice, overlapping included, is not found'),
    'A1465': ('test/readings/correction_test.dart',
     'a start: never the first character, only after whitespace'),
    'A148': ('test/journal/night_test.dart',
     'every version-1 night reads whole and saves as '
     'version 7'),
    'A150': ('test/journal/night_test.dart',
     'the file holds exactly the version-7 fields'),
    'A1663': ('test/readings/usage_test.dart',
     'strict (SoulDreams Dev): any malformed record refuses the '
     'whole usage'),
    'A1664': ('test/readings/usage_test.dart',
     'not strict: malformed records ignored and counted, whole '
     'ones kept'),
    'A1665': ('test/readings/usage_test.dart',
     'not strict: malformed records ignored and counted, whole '
     'ones kept'),
    'A1666': ('test/readings/usage_test.dart',
     'not strict: malformed records ignored and counted, whole '
     'ones kept'),
    'A1679': ('test/journal/night_test.dart',
     'the file holds exactly the version-7 fields'),
    'A1739': ('test/journal/returning_test.dart',
     'a whole word, as spelled latest, three dates '
     'at most'),
    'A1740': ('test/journal/returning_test.dart',
     'a whole word, as spelled latest, three dates '
     'at most'),
    'A1742': ('test/journal/returning_test.dart',
     'a whole word, as spelled latest, three dates '
     'at most'),
    'A1743': ('test/journal/returning_test.dart',
     'at most ten words return, each date once'),
    'A1744': ('test/journal/returning_test.dart',
     'a whole word, as spelled latest, three dates '
     'at most'),
    'A1745': ('test/journal/returning_test.dart',
     'a whole word, as spelled latest, three dates '
     'at most'),
    'A1746': ('test/journal/returning_test.dart',
     'at most ten words return, each date once'),
    'A1752': ('test/journal/night_old_test.dart',
     'a round: one to three questions, one answer'),
    'A1753': ('test/journal/night_old_test.dart',
     'a round: one to three questions, one answer'),
    'A1754': ('test/journal/night_old_test.dart',
     'a round: one to three questions, one answer'),
    'A1755': ('test/journal/night_old_test.dart',
     'a round: one to three questions, one answer'),
    'A1756': ('test/journal/night_old_test.dart',
     'a close holds questions once met, responses with them'),
    'A1757': ('test/journal/night_old_test.dart',
     'a close holds questions once met, responses with them'),
    'A1759': ('test/journal/night_old_test.dart',
     'a dream label: several dreams only'),
    'A1760': ('test/journal/night_old_test.dart',
     'a dream label: several dreams only'),
    'A1761': ('test/journal/night_old_test.dart',
     'a dream label: several dreams only'),
    'A1778': ('test/journal/returning_test.dart',
     'a night recorded after tonight is not an '
     'earlier night'),
    'A1780': ('test/journal/night_old_test.dart',
     'tries outside 1 and 2'),
    'A1781': ('test/journal/night_old_test.dart',
     'tries outside 1 and 2'),
    'A1782': ('test/journal/night_old_test.dart',
     'tries outside 1 and 2'),
    'A1783': ('test/journal/night_old_test.dart',
     'the tries at the questions are kept'),
    'A1784': ('test/journal/night_old_test.dart',
     'tries outside 1 and 2'),
    'A1785': ('test/journal/night_old_test.dart',
     'the tries at the questions are kept'),
    'A1792': ('test/journal/night_old_test.dart',
     'a dream label: several dreams only'),
    'A1793': ('test/journal/night_old_test.dart',
     'a dream label: several dreams only'),
    'A1794': ('test/journal/night_old_test.dart',
     'a dream label: several dreams only'),
    'A7': ('test/journal/night_test.dart',
     'not a night of version 1 to 7: null'),
    'A839': ('test/journal/night_test.dart',
     'every version-2 night reads whole, unread, and saves '
     'as version 7'),
    'A841': ('test/journal/night_test.dart',
     'every version-2 night reads whole, unread, and saves '
     'as version 7'),
    'A984': ('test/journal/night_test.dart',
     'every version-4 night reads whole and saves as '
     'version 7'),
    'A985': ('test/journal/night_test.dart',
     'every version-3 night reads whole and saves as '
     'version 7'),
}

EDITED = {
    'A1409': ('      atFoot: n.hasReading && !_landing,\n', '      atFoot: true,\n'),
    'A1743': ('if (out.length >= maxReturning) break;\n', ''),
    'A1123': ('formatVersion => _talkKeys,',
     'formatVersion => _openingKeys,'),
    'A1132': ('return (arc == -1 || arc == readings.length '
     '- 1) &&\n      '
     '',
     'return '),
    'A1183': ('=> Night(\n      id: '
     'id,\n      firstRecorded: firstRecorded,\n '
     '     date: date,\n  '
     '    closes: closes,\n   '
     '   lang: lang,\n    '
     '  name: name,\n     '
     ' entries: entries,\n      '
     'band: band,\n      close: '
     'close,\n      before: before,\n '
     '     readings: readings,\n  '
     '    opening: opening,\n   '
     '   usage: usage,\n    '
     '  seed: seed,\n     '
     ' talk: talk);\n\n  /// The same night, '
     'read',
     '=> Night(\n      id: '
     'id,\n      firstRecorded: firstRecorded,\n '
     '     date: date,\n  '
     '    closes: closes,\n   '
     '   lang: lang,\n    '
     '  name: name,\n     '
     ' entries: entries,\n      '
     'band: band,\n      before: '
     'before,\n      readings: readings,\n '
     '     opening: opening,\n  '
     '    usage: usage,\n   '
     '   seed: seed,\n    '
     '  talk: talk);\n\n  /// The same '
     'night, read'),
    'A1184': ('=> Night(\n      id: '
     'id,\n      firstRecorded: firstRecorded,\n '
     '     date: date,\n  '
     '    closes: closes,\n   '
     '   lang: lang,\n    '
     '  name: name,\n     '
     ' entries: entries,\n      '
     'band: band,\n      close: '
     'close,\n      before: before,\n '
     '     readings: readings,\n  '
     '    opening: opening,\n   '
     '   usage: usage,\n    '
     '  seed: seed,\n     '
     ' talk: talk);\n\n  /// The same night '
     'holding [close]',
     '=> Night(\n      id: '
     'id,\n      firstRecorded: firstRecorded,\n '
     '     date: date,\n  '
     '    closes: closes,\n   '
     '   lang: lang,\n    '
     '  name: name,\n     '
     ' entries: entries,\n      '
     'close: close,\n      before: '
     'before,\n      readings: readings,\n '
     '     opening: opening,\n  '
     '    usage: usage,\n   '
     '   seed: seed,\n    '
     '  talk: talk);\n\n  /// The same '
     'night holding [close]'),
    'A1186': ('=> Night(\n      id: '
     'id,\n      firstRecorded: firstRecorded,\n '
     '     date: date,\n  '
     '    closes: closes,\n   '
     '   lang: lang,\n    '
     '  name: name,\n     '
     ' entries: entries,\n      '
     'band: band,\n      close: '
     'close,\n      before: before,\n '
     '     readings: readings,\n  '
     '    opening: opening,\n   '
     '   usage: usage,\n    '
     '  seed: seed,\n     '
     ' talk: talk);\n\n  /// The same night '
     'holding [before]',
     '=> Night(\n      id: '
     'id,\n      firstRecorded: firstRecorded,\n '
     '     date: date,\n  '
     '    closes: closes,\n   '
     '   lang: lang,\n    '
     '  name: name,\n     '
     ' entries: entries,\n      '
     'band: band,\n      close: '
     'null,\n      before: before,\n '
     '     readings: readings,\n  '
     '    opening: opening,\n   '
     '   usage: usage,\n    '
     '  seed: seed,\n     '
     ' talk: talk);\n\n  /// The same night '
     'holding [before]'),
    'A1187': ('=> Night(\n      id: '
     'id,\n      firstRecorded: firstRecorded,\n '
     '     date: date,\n  '
     '    closes: closes,\n   '
     '   lang: lang,\n    '
     '  name: name,\n     '
     ' entries: entries,\n      '
     'band: band,\n      close: '
     'close,\n      before: before,\n '
     '     readings: readings,\n  '
     '    opening: opening,\n   '
     '   usage: usage,\n    '
     '  seed: seed,\n     '
     ' talk: talk);\n\n  /// The same night '
     'holding [dreams]',
     '=> Night(\n      id: '
     'id,\n      firstRecorded: firstRecorded,\n '
     '     date: date,\n  '
     '    closes: closes,\n   '
     '   lang: lang,\n    '
     '  name: name,\n     '
     ' entries: entries,\n      '
     'band: band,\n      close: '
     'close,\n      before: null,\n '
     '     readings: readings,\n  '
     '    opening: opening,\n   '
     '   usage: usage,\n    '
     '  seed: seed,\n     '
     ' talk: talk);\n\n  /// The same night '
     'holding [dreams]'),
    'A1679': ('const formatVersion = 7;',
     'const formatVersion = 6;'),
    'A1680': ("if (version < _sixthVersion && (x.containsKey('lines') || x.containsKey('state'))) "
     'return null;',
     "if (version < 0 && (x.containsKey('lines') || x.containsKey('state'))) "
     'return null;'),
    'A1681': ('of(ReadingKind.reading) <= maxReadings',
     'of(ReadingKind.reading) <= maxReadings + 1'),
    'A1683': ('final keys = version >= _sixthVersion ? _whyKeys',
     'final keys = version >= _sixthVersion ? _kindKeys'),
    'A1699': ('formatVersion => _talkKeys,',
     'formatVersion => _closeKeys,'),
    'A1708': ('=> Night(\n      id: '
     'id,\n      firstRecorded: firstRecorded,\n '
     '     date: date,\n  '
     '    closes: closes,\n   '
     '   lang: lang,\n    '
     '  name: name,\n     '
     ' entries: entries,\n      '
     'band: band,\n      close: '
     'close,\n      before: before,\n '
     '     readings: readings,\n  '
     '    opening: opening,\n   '
     '   usage: usage,\n    '
     '  seed: seed,\n     '
     ' talk: talk);\n\n  /// The same night '
     'holding [before]',
     '=> Night(\n      id: '
     'id,\n      firstRecorded: firstRecorded,\n '
     '     date: date,\n  '
     '    closes: closes,\n   '
     '   lang: lang,\n    '
     '  name: name,\n     '
     ' entries: entries,\n      '
     'band: band,\n      close: '
     'close,\n      before: before,\n '
     '     readings: readings,\n  '
     '    opening: opening,\n   '
     '   usage: usage,\n    '
     '  talk: talk);\n\n  /// The same '
     'night holding [before]'),
    'A1709': ('=> Night(\n      id: '
     'id,\n      firstRecorded: firstRecorded,\n '
     '     date: date,\n  '
     '    closes: closes,\n   '
     '   lang: lang,\n    '
     '  name: name,\n     '
     ' entries: entries,\n      '
     'band: band,\n      close: '
     'close,\n      before: before,\n '
     '     readings: readings,\n  '
     '    opening: opening,\n   '
     '   usage: usage,\n    '
     '  seed: seed,\n     '
     ' talk: talk);\n\n  /// The same night '
     'holding [dreams]',
     '=> Night(\n      id: '
     'id,\n      firstRecorded: firstRecorded,\n '
     '     date: date,\n  '
     '    closes: closes,\n   '
     '   lang: lang,\n    '
     '  name: name,\n     '
     ' entries: entries,\n      '
     'band: band,\n      close: '
     'close,\n      before: before,\n '
     '     readings: readings,\n  '
     '    opening: opening,\n   '
     '   usage: usage,\n    '
     '  talk: talk);\n\n  /// The same '
     'night holding [dreams]'),
    'A843': ('of(ReadingKind.reading) <= maxReadings',
     'of(ReadingKind.reading) >= 0'),
    'A850': ('=> Night(\n      id: '
     'id,\n      firstRecorded: firstRecorded,\n '
     '     date: date,\n  '
     '    closes: closes,\n   '
     '   lang: lang,\n    '
     '  name: name,\n     '
     ' entries: entries,\n      '
     'band: band,\n      close: '
     'close,\n      before: before,\n '
     '     readings: readings,\n  '
     '    opening: opening,\n   '
     '   usage: usage,\n    '
     '  seed: seed,\n     '
     ' talk: talk);\n\n  /// The same night, '
     'read',
     '=> Night(\n      id: '
     'id,\n      firstRecorded: firstRecorded,\n '
     '     date: date,\n  '
     '    closes: closes,\n   '
     '   lang: lang,\n    '
     '  name: name,\n     '
     ' entries: entries,\n      '
     'band: band,\n      close: '
     'close,\n      before: before,\n '
     '     opening: opening,\n  '
     '    usage: usage,\n   '
     '   seed: seed,\n    '
     '  talk: talk);\n\n  /// The same '
     'night, read'),
    'A856': ('if (usage != null && readings == null '
     '&& opening == null && talk == null) '
     'throw',
     'if (false) throw'),
    'A865': ('=> Night(\n      id: '
     'id,\n      firstRecorded: firstRecorded,\n '
     '     date: date,\n  '
     '    closes: closes,\n   '
     '   lang: lang,\n    '
     '  name: name,\n     '
     ' entries: entries,\n      '
     'band: band,\n      close: '
     'close,\n      before: before,\n '
     '     readings: readings,\n  '
     '    opening: opening,\n   '
     '   usage: usage,\n    '
     '  seed: seed,\n     '
     ' talk: talk);\n\n  /// The same night, '
     'read',
     '=> Night(\n      id: '
     'id,\n      firstRecorded: firstRecorded,\n '
     '     date: date,\n  '
     '    closes: closes,\n   '
     '   lang: lang,\n    '
     '  name: name,\n     '
     ' entries: entries,\n      '
     'band: band,\n      close: '
     'close,\n      before: before,\n '
     '     readings: readings,\n  '
     '    opening: opening,\n   '
     '   seed: seed,\n    '
     '  talk: talk);\n\n  /// The same '
     'night, read'),
    'A976': ('opening == null && talk == null) throw',
     'talk == null) throw'),
    'A988': ('read.$1 != null || opened.$1 != null || '
     'talk != null)',
     'read.$1 != null || talk != null)'),
    'A909': ('bool isRead(Night night) => night.hasReading;', 'bool isRead(Night night) => false;'),
}

_S = 'lib/readings/session.dart'
_ST = 'test/readings/session_test.dart'
_A = 'lib/readings/after.dart'
_AT = 'test/readings/after_test.dart'
_C = 'lib/readings/conversation.dart'
_CT = 'test/readings/conversation_test.dart'
_W = 'lib/readings/send.dart'
_WT = 'test/readings/send_test.dart'
_J = 'lib/journal/journal.dart'
_T = 'test/journal/talk_test.dart'
_N = 'lib/journal/night.dart'
_V = 'lib/journal/pages/close_view.dart'
_VT = 'test/journal/pages/close_view_test.dart'
_P = 'lib/journal/pages/night_page.dart'

NEW = [
    # Storage (version 7): the conversation kept, refused when broken.
    ('A1865', _N, "    if (json['talk'] != null && talk == null) return null;\n", '', _T,
     'a broken conversation is refused, the file left alone'),
    ('A1866', _N, 'if (readings == null && talk != null && '
     '(talk!.alongside != null || talk!.after.isNotEmpty)) {',
     'if (false) {', _T, 'nothing after readings is held by a night with none'),
    ('A1867', _J,
     'if (!isEmptyText(d)) Told(d),\n                ..._arrived(n.entries, was),\n'
     '                ...n.entries.whereType<Waiting>(),\n              ];\n'
     '        if (entries.isEmpty) return null;\n        return n.withTalk',
     'Told(d),\n                ..._arrived(n.entries, was),\n'
     '                ...n.entries.whereType<Waiting>(),\n              ];\n'
     '        if (entries.isEmpty) return null;\n        return n.withTalk',
     _T, 'kept with its dreams: blanks dropped, a later arrival stays'),
    ('A1868', _J, 'if (n.hasReading) return n;\n        final entries', 'final entries', _T,
     'a read night keeps its conversation from a late turn'),
    ('A1869', _J, 'kept = n.hasReading && _begins(talk.after, n.talk?.after ?? const []);', 'kept = n.hasReading;', _AT,
     'a kept conversation that drops a write is refused'),
    ('A1870', _J, 'dropOpening: n.opening?.mirror != null', 'dropOpening: false', _ST,
     'the old mirror goes when the night is read'),
    ('A1871', _J, 'dropOpening: n.opening?.mirror != null', 'dropOpening: true', _ST,
     'an empty reading is read anew, the rest kept'),
    # The routes: what is sent and what is taken for an answer.
    ('A1872', _W, 'const tries = 3;', 'const tries = 1;', _ST,
     'a failed turn: tried thrice, kept, asked at next start'),
    ('A1873', _C, 'talk.now || talk.rounds.length >= maxRounds', 'talk.now', _CT,
     'questions or readings until three rounds, or Interpret Now'),
    ('A1874', _C, 'if (night.hasReading) ..._closeSaid(night),', '', _CT, 'an old read night: all it holds, in order'),
    ('A1875', _C, '    ?_readingsSaid(night),\n', '', _CT, 'a new night: rounds, readings, then what was written'),
    ('A1876', _C, "'returning': returningJson(returning),", "'returning': const <Object>[],", _CT,
     'the request: five fields, nothing else'),
    # The flow.
    ('A1877', _S, 'if (n.hasReading) return _to(Stage.read);\n', '', _ST,
     'resume: a round waiting, a night read, a night without words'),
    ('A1878', _S, '(a is Asks && want == wantRead)', 'false', _ST,
     'a reply, or questions where readings were wanted, is a failure'),
    ('A1880', _S, 'await capture?.call(id, words);', '', _ST,
     'three rounds at most: the fourth turn asks for the readings'),
    ('A1881', _A, 'if (_night?.talk?.unanswered ?? false) await _reply();', '', _AT,
     'opening the night asks for a reply still owed, once'),
    ('A1882', _A, 'if (talk.unanswered) await _reply();', '', _AT, 'a failed reply: two more tries; the write stays'),
    ('A1883', _A, 'return a is Replies ? a : (throw const SendFailure(-1));', 'return a;', _AT,
     'an answer that is not a reply is a failure'),
    ('A1884', _A, 'added: now,', 'added: was?.added,', _AT, 'Add to Journal: once, the writing goes on'),
    ('A1885', _A, 'if (_closed || !await _refresh()) return;\n      final talk', 'await _refresh();\n      final talk',
     _AT, 'after the page is gone, a reply that comes is dropped'),
    # The screens.
    ('A1886', _V, 'if (mounted && _field.text == text) _field.clear();', '', _VT,
     'a write: kept, captured, its bubble, then the reply'),
    ('A1887', _V, "?? '[MP·113]';", "?? '';", _VT, 'a failed reply: its line; sent empty it comes'),
    ('A1888', _P, "?? '[MP·112]';", "?? '';", _VT,
     'the readings, the passage across, the questions back, the field'),
    ('A1889', _P, 'if (alongside != null && alongside.back.isNotEmpty) ...[', 'if (false) ...[', _VT,
     'the readings, the passage across, the questions back, the field'),
    ('A1890', 'lib/readings/painting.dart', 'send(night.talk?.alongside?.scenery)', 'send(null)',
     'test/readings/painting_test.dart', 'the setting kept with the readings is sent'),
    ('A1891', 'lib/journal/returning.dart', '      ...?n.talk?.alongside?.images,\n', '', 'test/journal/returning_test.dart',
     'a whole word, as spelled latest, three dates at most'),
    ('A1892', _J, 'readings: [...?n.readings, ...readings], usage', 'readings: readings, usage', _T,
     'one journal of version 6 nights keeps everything'),
    ('A1893', _P, 'if (n.hasReading || n.close != null) ?_close(n),', 'if (n.hasReading) ?_close(n),', _VT,
     "declines only: an old close's writing stays, no field"),
]


def applied(rows):
    # [rows] with the retired dropped, the renamed and edited in their place,
    # and the new ones after them.
    kept = []
    for code, path, old, new, test, name in rows:
        if code in RETIRED:
            continue
        test, name = RENAMED.get(code, (test, name))
        old, new = EDITED.get(code, (old, new))
        kept.append((code, path, old, new, test, name))
    return kept + NEW
