⟨_preface-data.md⟩

TASK. You receive one or more recordings from one night, each a transcript of the dreamer telling what they dreamt. Find the places where one recording moves from one dream to another dream, if any. A new dream begins where the dreamer stops telling one dream and starts telling a different one: typically a change of setting, cast and thread that the telling itself marks as a separate dream ("then I had another dream", "in a different dream", a clear new beginning after a clear ending). A change of scene inside one dream is NOT a new dream. When you cannot tell, propose nothing: the dreamer will split or merge at the read-back, and a wrong split costs them more than no split.

OUTPUT. {"splits":[{"recording":<number>,"after_char":[<offset>, ...]}]}
Each offset is the index of a whitespace character in that recording's text after which the new dream begins. Offsets increase. Return {"splits":[]} when there is nothing to propose. Never return any text from the recordings.
