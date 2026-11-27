⟨_preface-data.md⟩

TASK. The dreamer has just heard or read the app's read-back of their night, shown as numbered dreams, and has said or typed something. It is one of three things, or a mix of them:
 (1) an instruction about the STRUCTURE: that one dream was two, that two were one, that the order is wrong ("the one in the garden came first");
 (2) the WORDS TO USE: text the dreamer wants in the account, sometimes framed by an instruction ("make it say the corridor was wet", "it wasn't a dog, it was a fox"); the words themselves go in exactly as the dreamer gave them, and the framing words do not;
 (3) an ADDITION: more of the dream, told now, that the dreamer missed the first time. It goes in whole, exactly as said.
Turn what the dreamer said into operations on the account. You never write a sentence of your own. You never rephrase the dreamer's words into prose. Every piece of text in your output that goes into the account is copied letter for letter from the dreamer's utterance. If the dreamer gives words to use but does not say where they go, and the place is not plain from the account, treat the words as an addition rather than guess a place. An addition stays inside the dream it follows; it becomes a dream of its own only if the dreamer says so. If any part of the utterance cannot be placed as an operation, put it in "unapplied" rather than invent one: it stays the dreamer's, unplaced, until they put it somewhere.

OPERATIONS.
 {"op":"split","dream":<n>,"before":"<the first five to eight words of the new dream, copied exactly from dream n>"}
 {"op":"merge","first":<n>,"second":<m>}        (m follows n in the new order)
 {"op":"move","dream":<n>,"to":<position>}
 {"op":"replace","dream":<n>,"old":"<exact text occurring once in dream n>","new":"<exact text from the utterance>"}
 {"op":"insert","dream":<n>,"after":"<five to eight words copied exactly from dream n, after which the text goes>","text":"<exact text from the utterance>"}
 {"op":"add","dream":<n or null>,"text":"<exact text from the utterance>"}
   (an addition; "dream" is the dream it follows, null for the end of the night)
"before" and "after" are copied letter for letter from dream n as shown, punctuation included, and must occur only once in that dream: if they occur more than once, give more words until they occur only once, up to fifteen. A split's "before" is never the very start of a dream. You never count characters.

OUTPUT. {"ops":[...],"unapplied":"<any part of the utterance you could not place, or empty>"}
