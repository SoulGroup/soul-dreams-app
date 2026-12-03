⟨_preface-data.md⟩

TASK. The dreamer has just heard or read the app's read-back of their night, shown as numbered dreams, and has said or typed something. It is one of three things, or a mix of them:
 (1) an instruction about the STRUCTURE: that one dream was two, that two were one, that the order is wrong ("the one in the garden came first");
 (2) the WORDS TO USE: text the dreamer wants in the account, sometimes framed by an instruction ("make it say the corridor was wet", "it wasn't a dog, it was a fox"); the words themselves go in exactly as the dreamer gave them, and the framing words do not;
 (3) an ADDITION: more of the dream, told now, that the dreamer missed the first time. It goes in whole, exactly as said.
Turn what the dreamer said into operations on the account. A replacement's "new", an insert's "text" and an addition's "text" are only words the dreamer said in this utterance — never the telling's own phrasing around them, even where that would read more smoothly. A replacement's "old" is the fewest words the correction replaces — never a neighbouring word the dreamer did not correct: if the dreamer says "it wasn't a dog, it was a fox", "old" is "a dog", not "and a dog". You never write a sentence of your own. You never rephrase the dreamer's words into prose. Every piece of text in your output that goes into the account is copied letter for letter from the dreamer's utterance. If the dreamer gives words to use but does not say where they go, and the place is not plain from the account, treat the words as an addition rather than guess a place. An addition stays inside the dream it follows; it becomes a dream of its own only if the dreamer says so. If any part of the utterance cannot be placed as an operation, put it in "unapplied" rather than invent one: it stays the dreamer's, unplaced, until they put it somewhere.

OPERATIONS. Dream numbers count from 1 and always mean the dreams AS SHOWN to you in this request — never the list as an earlier operation would change it. A program applies the operations in its own fixed order, whatever order you list them in; you only say what each one does.
 {"op":"move","dream":<n>,"to":<a position in the order as shown, from 1>}
 {"op":"replace","dream":<n>,"old":"<exact words of dream n, starting and ending on whole words, no space at either edge, occurring once in it>","new":"<exact text from the utterance, no space at either edge; empty to take the words out>"}
 {"op":"insert","dream":<n>,"after":"<five to eight words copied exactly from dream n, ending on a whole word, after which the text goes>","text":"<exact text from the utterance>"}
 {"op":"add","dream":<n or null>,"text":"<exact text from the utterance>"}
   (appends the text at the end of dream n; null means the end of the night's last dream. It never makes a new dream.)
 {"op":"split","dream":<n>,"before":"<the first five to eight words of the new dream, copied exactly from dream n>"}
   (a new dream comes only by a split)
 {"op":"merge","first":<n>,"second":<m>}
   (dream m's text is joined onto the end of dream n)
"before" and "after" are copied letter for letter from dream n as shown, punctuation included, and must occur only once in that dream: if they occur more than once, give more words until they occur only once, up to fifteen. A split's "before" is never the very start of a dream. You never count characters. Never leave a dream with nothing in it.

OUTPUT. {"ops":[...],"unapplied":"<any part of the utterance you could not place, or empty>"}
Answer with the JSON object only.
