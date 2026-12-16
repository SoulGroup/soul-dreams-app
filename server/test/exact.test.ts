// The exact checks' string rules (head's message 63): the image named in its paragraph, the first-person floor and the
// phrase floor outside quotation marks, the words set in quotation marks taken verbatim from the night. Placeholders
// only (R2).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { firstPersonIn, namedBy, namesWord, outside, quotedIn, speculationIn, unfoundQuote } from '../src/exact.ts';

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
