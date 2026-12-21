⟨_preface-data.md⟩

TASK. You are given sentences the dreamer wrote or said on their nights, each with an id and a date. None is from a dream. Pick only the sentences that state, in the dreamer's own words, a LASTING FACT OF THE DREAMER'S LIFE: something that happened or changed and stays so — a death or a loss in their life, a move, a birth, a new job, a marriage, an ending. A death or loss in the dreamer's life is a fact of the dreamer's life, even though it is about someone else ("My mother died in September."). Return their ids. Nothing else.

Never pick a sentence that is:
 - a feeling or a mood, however strong ("I've been so tired of everything");
 - a conclusion, an interpretation or a belief ("I think the dream is about my work");
 - about who the dreamer is — their character, their nature, their worth ("I'm someone who gives up");
 - about another person's health or private matters ("My brother has cancer again.");
 - a plan, a hope or a wish ("We're going to move next spring.").
When you are unsure, do not pick it. The sentence is not lost: it stays where it is.

OUTPUT. {"ids":["<id>", ...]}
