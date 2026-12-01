# The files the import may copy (docs/workflow.md, "Imports"; D32 Q5).
# One row per file: its path in the documents repository, its path in
# this repository, and its kind (importer.KINDS). Anything not listed
# here is refused. The owner gave the documents paths (D35); Task 2a
# filled them in.
ROWS = (
    ('product/technology-handover.md', 'docs/source/technology-handover.md', 'copy'),
    ('product/main-path.md', 'docs/source/main-path.md', 'copy'),
    ('product/how-the-ai-appears.md', 'docs/source/how-the-ai-appears.md', 'copy'),
    ('product/design-system.md', 'docs/source/design-system.md', 'copy'),
    ('product/experience-map.md', 'docs/source/experience-map.md', 'copy'),
    ('product/product-and-design-principles.md', 'docs/source/product-principles.md', 'copy'),
    ('interpretation/requirements-list.md', 'docs/source/requirements-list.md', 'copy'),
    ('interpretation/tester-disclosure-specification.md',
     'docs/source/tester-disclosure-specification.md', 'copy'),
    ('interpretation/change-record.md', 'docs/source/interpretation-change-record.md', 'copy'),
    # D171: Interpretation's own documents on the opening and the close
    # (C143-I, C150-I), read by the build from the checked copies only.
    ('interpretation/the-opening-draft-8.md', 'docs/source/the-opening.md', 'copy'),
    ('interpretation/the-close-draft-5.md', 'docs/source/the-close.md', 'copy'),
    # D182: Lens Practice (Draft 11, C149-I) and the twelve admitted lens
    # files (C155-I item 2, their status lines at C157-I), read by the
    # build from the checked copies whole; what the model is given of
    # each (sections 3, 4, 5, 6 and 11, never 7: C155-I item 8) is made
    # from these copies in the orchestration branch, never written.
    ('interpretation/lens-practice.md', 'docs/source/lens-practice.md', 'copy'),
    # Head's message 50, item 1: the Waking-Material Pass (C82-I), whose
    # table says which traditions the stance, the asking and the bridge may
    # let read; K's needs are decided against it.
    ('interpretation/lens-register/lens-register-waking-material-pass.md',
     'docs/source/lens-register-waking-material-pass.md', 'copy'),
    ('interpretation/lens-register/lens-jungian.md', 'docs/source/lens-jungian.md', 'copy'),
    ('interpretation/lens-register/lens-adlerian.md', 'docs/source/lens-adlerian.md', 'copy'),
    ('interpretation/lens-register/lens-existential-phenomenological.md',
     'docs/source/lens-existential-phenomenological.md', 'copy'),
    ('interpretation/lens-register/lens-artemidorus.md', 'docs/source/lens-artemidorus.md', 'copy'),
    ('interpretation/lens-register/lens-islamic-tabir.md', 'docs/source/lens-islamic-tabir.md', 'copy'),
    ('interpretation/lens-register/lens-sufi.md', 'docs/source/lens-sufi.md', 'copy'),
    ('interpretation/lens-register/lens-talmudic.md', 'docs/source/lens-talmudic.md', 'copy'),
    ('interpretation/lens-register/lens-biblical.md', 'docs/source/lens-biblical.md', 'copy'),
    ('interpretation/lens-register/lens-asclepian.md', 'docs/source/lens-asclepian.md', 'copy'),
    ('interpretation/lens-register/lens-tibetan-dream-yoga.md', 'docs/source/lens-tibetan-dream-yoga.md', 'copy'),
    ('interpretation/lens-register/lens-advaita.md', 'docs/source/lens-advaita.md', 'copy'),
    ('interpretation/lens-register/lens-zhuangzi-liezi.md', 'docs/source/lens-zhuangzi-liezi.md', 'copy'),
    ('product/product-change-record.md', 'docs/source/product-change-record.md', 'copy'),
    ('technology/technology-change-record.md', 'docs/source/technology-change-record.md', 'copy'),
    ('technology/technical-answers.md', 'docs/source/technical-answers.md', 'copy'),
    ('product/places-register.csv', 'app/assets/words/places-register.csv', 'words'),
    ('product/founder-lists-for-technology.md',
     'app/assets/words/founder-lists-for-technology.md', 'lists'),
)
