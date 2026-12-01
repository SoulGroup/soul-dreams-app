⟨_preface-data.md⟩

TASK. You receive one or more recordings from one night, each the text of the dreamer telling what they dreamt. Find the places where one recording moves from one dream to another dream, if any. A new dream begins where the dreamer stops telling one dream and starts telling a different one: typically a change of setting, cast and thread that the telling itself marks as a separate dream ("then I had another dream", "in a different dream", a clear new beginning after a clear ending). Where the dreamer says such words, the new dream begins with them. A change of scene inside one dream is NOT a new dream. When you cannot tell, propose nothing: the dreamer will split or merge at the read-back, and a wrong split costs them more than no split.

HOW TO MARK A NEW DREAM. Give its first words, copied exactly from the recording as you received it, letter for letter, punctuation included: about five to eight words. They must occur only once in that recording; if those words also appear elsewhere in it, give more of what follows, until they occur only once, up to fifteen words. List the new dreams of a recording in the order they come.

Recordings are numbered from 1, in the order they are given to you; "recording" in your answer is that number, and each start belongs to the recording it is copied from. Answer with the JSON object only, never with sentences.

OUTPUT. {"splits":[{"recording":<number>,"starts":["<first words of a new dream>", ...]}]}
Return {"splits":[]} when there is nothing to propose.
