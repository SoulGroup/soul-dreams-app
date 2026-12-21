// The exact checks' string rules (head's message 63): the image named in its paragraph, the first-person floor and the
// phrase floor outside quotation marks, the words set in quotation marks taken verbatim from the night. Placeholders
// only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { afterYour, endsOnQuestion, isoDateIn, sharesRun, firstPersonIn, firstSentence, namedBy, namesWord, outside, plainLine, quotedIn, sentenceCount, speculationIn, unfoundQuote, phraseOutside, sameLabel } from '../src/exact.ts';

const FLOOR = { exact: ['I', "I'm", "I'll"], anyCase: ['me', 'my', 'mine', 'we', "let's", 'our'] };

test('outside and quotedIn split at quotation marks', () => {
  const text = 'A "pear" here, then “a door” there, and no more.';
  assert.equal(outside(text), 'A   here, then   there, and no more.');
  assert.deepEqual(quotedIn(text), ['pear', 'a door']);
  assert.deepEqual(quotedIn('none at all'), []);
  assert.deepEqual(quotedIn('an empty "" pair and "  " blanks'), []);
  assert.equal(outside('one stray " mark'), 'one stray " mark');
  // Swedish marks and guillemets are quotation marks; a single mark never is.
  assert.deepEqual(quotedIn('Och \u201dett hus\u201d, \u00aben d\u00f6rr\u00bb och \u00bben b\u00e5t\u00bb h\u00e4r.'), ['ett hus', 'en d\u00f6rr', 'en b\u00e5t']);
  assert.deepEqual(quotedIn("A 'single' mark and the dreamer's own."), []);
});

test("the image's word: whole, any case, possessive", () => {
  assert.equal(namesWord('The pear stays green.', 'pear'), true);
  assert.equal(namesWord('The PEAR stays green.', 'pear'), true);
  assert.equal(namesWord('The prepear stays green.', 'pear'), false, 'not inside a longer word');
  assert.equal(namesWord("The pear's skin is green.", 'pear'), true);
  assert.equal(namesWord('The pear’s skin is green.', 'pear'), true);
  assert.equal(namesWord('A green   door\nstands open.', 'green door'), true);
  assert.equal(namesWord('The pear is "a pear" again.', 'a pear'), true, 'inside quotation marks too');
});

test("the image's word: a plural or another form does not pass", () => {
  assert.equal(namesWord('Two pears stay green.', 'pear'), false);
  assert.equal(namesWord("The pears' skin is green.", 'pear'), false);
  assert.equal(namesWord('A pearl is not a pear tree... it is.', 'pearl tree'), false);
  assert.equal(namesWord('The repeat of it.', 'pear'), false);
  assert.equal(namesWord('Nothing of it.', 'pear'), false);
  assert.equal(namesWord('Anything.', ''), false);
  assert.equal(namesWord('A (green) door.', '(green) door'), true, 'a word with signs in it is taken as it stands');
});

test('the first-person floor: whole words outside quotation marks', () => {
  assert.equal(firstPersonIn('I see a door.', FLOOR, []), 'I');
  assert.equal(firstPersonIn("It is what I'm shown.", FLOOR, []), "I'm");
  assert.equal(firstPersonIn('Look at MY door.', FLOOR, []), 'MY');
  assert.equal(firstPersonIn('Let’s stay here.', FLOOR, []), "Let's");
  assert.equal(firstPersonIn('Mine is the door.', FLOOR, []), 'Mine');
  assert.equal(firstPersonIn('Our tradition sees it.', FLOOR, []), 'Our');
});

test('the first-person floor leaves what it does not name', () => {
  assert.equal(firstPersonIn('A door, a boat; he said so.', FLOOR, []), null);
  assert.equal(firstPersonIn('i as a lower-case letter, and I’d is not listed', FLOOR, []), null, 'I is case-sensitive; I’d is not in this floor');
  assert.equal(firstPersonIn('Something in a mind and a men and a meal.', FLOOR, []), null, 'a word inside another is not the word');
  assert.equal(firstPersonIn('A "my own door" is quoted, so it stays.', FLOOR, []), null, 'inside quotation marks it is the dreamer’s');
  assert.equal(firstPersonIn('A “we saw” is quoted, so it stays.', FLOOR, []), null);
});

test("an inventory word of the night is exempt", () => {
  assert.equal(firstPersonIn('Down in the mine there is a lamp.', FLOOR, ['the mine']), null);
  assert.equal(firstPersonIn('Down in the Mine there is a lamp.', FLOOR, ['the mine']), null);
  assert.equal(firstPersonIn('Down in the mine I see a lamp.', FLOOR, ['the mine']), 'I', 'only the inventory word is exempt');
  assert.equal(firstPersonIn('Down in the mine there is a lamp.', FLOOR, ['a lamp']), 'mine');
  assert.equal(firstPersonIn('We looked.', { exact: [], anyCase: ['we'] }, ['we']), null);
});

test('the phrase floor: a phrase outside quotation marks, any case', () => {
  const phrases = ['perhaps you', 'you seem'];
  assert.equal(speculationIn('Perhaps you stay.', phrases), true);
  assert.equal(speculationIn('Here "perhaps you" is quoted.', phrases), false);
  assert.equal(speculationIn('A door that stays shut.', phrases), false);
  // Whole words, spaces alike: "you seem" is not in "the bayou seemed"; two spaces or a line break are one.
  const you = ['you seem', 'suggests you'];
  assert.equal(speculationIn('The bayou seemed still.', you), false);
  assert.equal(speculationIn('The blossom suggests youth here.', you), false);
  assert.equal(speculationIn('Perhaps  you stay, and perhaps\nyou go.', phrases), true);
  assert.equal(speculationIn('Anything at all.', []), false);
});

test("a quotation not in the night's words is found out", () => {
  const night = ['a door in the field', 'a boat on the sea'];
  assert.equal(unfoundQuote('It says "a door  in the\nfield" here.', night), false, 'whitespace runs match');
  assert.equal(unfoundQuote('It says “a boat on” here.', night), false);
  assert.equal(unfoundQuote('It says "a window" here.', night), true);
  assert.equal(unfoundQuote('It says "A DOOR" here.', night), true, 'verbatim means letter for letter');
  assert.equal(unfoundQuote('Nothing is quoted here.', night), false);
});

test('an image named by a dream, each dream once', () => {
  const inventory = [
    { dream: 1, word: 'door' },
    { dream: 1, word: 'field' },
    { dream: 2, word: 'boat' },
    { dream: 2, word: 'door' },
  ];
  assert.equal(namedBy('The door and the boat sit together.', inventory), true);
  assert.equal(namedBy('The field and the boat sit together.', inventory), true);
  assert.equal(namedBy('Only the boat is here.', inventory), false);
  assert.equal(namedBy('Only the door is here, found in both dreams.', inventory), false, 'one word counts for one dream only');
  assert.equal(namedBy('The field and the door are here.', inventory), true, 'field from one dream, door from the other');
  // Two words of one dream name one dream; a phrase holding another dream's word names the phrase's dream only.
  assert.equal(namedBy('The door and the field are here.', [{ dream: 1, word: 'door' }, { dream: 1, word: 'field' }]), false);
  assert.equal(namedBy('The red door stays shut.', [{ dream: 1, word: 'red door' }, { dream: 2, word: 'door' }]), false);
  assert.equal(namedBy('The red door and a boat.', [{ dream: 1, word: 'red door' }, { dream: 2, word: 'boat' }]), true);
  assert.equal(namedBy('The field and the door are here.', [{ dream: 1, word: 'door' }, { dream: 1, word: 'field' }]), false, 'two words of one dream');
  assert.equal(namedBy('Nothing named.', inventory), false);
  assert.equal(namedBy('A "boat" and a “door” quoted.', inventory), true, 'inside quotation marks too');
});

// Head's messages 63 and 64: the concepts' rules.
test('a concept directly after "your", outside quotation marks', () => {
  assert.equal(afterYour('Here is your shadow at the door.', ['shadow']), 'shadow');
  assert.equal(afterYour('Here is YOUR  Golden Shadow at the door.', ['golden shadow']), 'golden shadow');
  assert.equal(afterYour('The shadow is yours, and your own shadow stays.', ['shadow']), null, 'not directly after');
  assert.equal(afterYour('You wrote "your shadow" in the dream.', ['shadow']), null, 'inside quotation marks');
  assert.equal(afterYour('A yourself shadow.', ['shadow']), null, 'a whole word');
  assert.equal(afterYour('Anything at all.', []), null);
  assert.equal(afterYour('Foryour shadow.', ['shadow']), null, 'a whole word before');
  assert.equal(afterYour('Here is your shadows.', ['shadow']), null, 'a whole word after');
});

test('the first sentence: up to the first full stop', () => {
  assert.equal(firstSentence('That is where it stood. Then more.'), 'That is where it stood.');
  assert.equal(firstSentence('It stood "there." Then more.'), 'It stood "there."');
  assert.equal(firstSentence('No stop at all'), 'No stop at all');
  assert.equal(firstSentence('Stop! Then more.'), 'Stop!');
  assert.equal(firstSentence('Why? Then more.'), 'Why?');
  assert.equal(firstSentence('Mr. Smith is one. Then more.'), 'Mr. Smith is one.', 'an abbreviation does not end it');
  assert.equal(firstSentence('As in St. Augustine, it stands. Then more.'), 'As in St. Augustine, it stands.');
  assert.equal(firstSentence('So e.g. a door. Then more.'), 'So e.g. a door.');
  assert.equal(firstSentence('Som t.ex. en d\u00f6rr. Sedan mer.'), 'Som t.ex. en d\u00f6rr.');
  assert.equal(firstSentence('You wrote "it fell. Then rose" and more. Then more.'), 'You wrote "it fell. Then rose" and more.', 'not inside quotation marks');
  assert.equal(firstSentence('It stopped there\u2026 Then more.'), 'It stopped there\u2026', 'an ellipsis ends it');
});

test('phrases outside quotation marks, the account exempt', () => {
  const words = ['concept', 'concepts', 'tradition', 'traditions', 'L3', 'Depth Psychology'];
  assert.equal(phraseOutside('The concepts here are plain.', words, []), 'concepts');
  assert.equal(phraseOutside('A TRADITION speaks.', words, []), 'tradition');
  assert.equal(phraseOutside('Under L3 it stands.', words, []), 'L3');
  assert.equal(phraseOutside('Under depth  psychology it stands.', words, []), 'Depth Psychology');
  assert.equal(phraseOutside('You wrote "the tradition" there.', words, []), null, 'inside quotation marks');
  assert.equal(phraseOutside('The conceptual door.', words, []), null, 'a whole word');
  assert.equal(phraseOutside('The tradition of the door.', words, ['A tradition of doors']), null, 'a word of the account');
});

test('two labels alike: case, dashes, apostrophes, whitespace and composition', () => {
  assert.equal(sameLabel('Islamic ta\u02bfb\u012br', 'Islamic ta\u2018b\u012br'), true);
  assert.equal(sameLabel('Sufi \u2013 Ibn \u02bfArab\u012b', 'Sufi - Ibn  \u02bfArab\u012b'), true);
  assert.equal(sameLabel('b\u012b', 'bi\u0304'), true, 'composed or not');
  assert.equal(sameLabel('Jungian', 'jungian'), true);
  assert.equal(sameLabel('Jungian', 'Freudian'), false);
  assert.equal(sameLabel('', ''), false);
});

test('sentences counted as the first sentence ends them', () => {
  assert.equal(sentenceCount(''), 0);
  assert.equal(sentenceCount('  '), 0);
  assert.equal(sentenceCount('What was the door to you?'), 1);
  assert.equal(sentenceCount('No stop at all'), 1);
  assert.equal(sentenceCount('A red door. What was it to you?'), 2);
  assert.equal(sentenceCount('A red door. A field. What was it?'), 3);
  assert.equal(sentenceCount('You said "it fell. Then rose" and more. Which was it?'), 2, 'not inside quotation marks');
  assert.equal(sentenceCount('Mr. Smith or Mrs. Jones?'), 1, 'an abbreviation does not end one');
});

test('a line compared plainly, and the question mark that ends one', () => {
  assert.equal(plainLine('  What WAS the door,  to you? '), 'what was the door to you');
  assert.equal(plainLine('?!'), '');
  assert.equal(endsOnQuestion('What was it?'), true);
  assert.equal(endsOnQuestion('Was it "the door?"'), true);
  assert.equal(endsOnQuestion('What was it? And then'), false);
  assert.equal(endsOnQuestion('What was it.'), false);
  assert.equal(endsOnQuestion(''), false);
});

// Head's message 72 item 5: an ISO date never shows; a question never echoes the telling.
test('an ISO date anywhere in a text', () => {
  assert.equal(isoDateIn('Did it come on 2026-05-09?'), true);
  assert.equal(isoDateIn('x2026-05-09y'), true);
  assert.equal(isoDateIn('on 9 May 2026'), false);
  assert.equal(isoDateIn('2026-5-09 and 26-05-09'), false);
});

test('a shared run of four words, case and punctuation ignored', () => {
  const told = ['The door was red, and the ' + 'bell rang twice in the field.', 'a boat on the water'];
  assert.equal(sharesRun('The door was red, and what then?', told, 4), true);
  assert.equal(sharesRun('THE DOOR... WAS RED and more', told, 4), true, 'case and punctuation are ignored');
  assert.equal(sharesRun('What was the bell like when it rang twice?', told, 4), false, 'two and three words only');
  assert.equal(sharesRun('A boat on the water?', told.slice(0, 1), 4), false, 'not in this telling');
  assert.equal(sharesRun('A boat on the water?', told, 4), true, 'in any telling');
  assert.equal(sharesRun('The door was?', told, 4), false, 'a sentence of fewer than four words shares no run');
  assert.equal(sharesRun('', told, 4), false);
  assert.equal(sharesRun('The door was red', [], 4), false);
});
