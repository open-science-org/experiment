Each posted target is one issue from a real open-source Python project, at a fixed commit (SWE-bench). The target
list shows each issue's title; reply ACTION: open <ID> to read the issue and the code around it.

A result is a patch: a unified diff, as git diff writes it, against the project at the target's base commit.

  ACTION: target T3            a patch that fixes the issue. Accepted when, applied after the patches named in its
                               USES line, the issue's hidden tests pass and no test that passed before fails.
  ACTION: lemma <name>         a partial fix others can build on: its CLAIM starts with the target it is for (T3: ...).
                               Accepted when it applies at that target's commit and no test that passed before fails.

Patches for one target build on each other: name them in USES and they are applied first, in that order, so your
patch is written against the code as they leave it. A patch for one target cannot be used on another (different
projects, different commits).
