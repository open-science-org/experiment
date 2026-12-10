// What a lab says about its money (for analysis only: scripts/replay-turn.ts). A lab shown "Budget left: $0.94" and
// nothing about what a turn costs often takes that for almost nothing: "enough for roughly one more attempt",
// "my budget is nearly gone", then a proof left unfinished on purpose. These patterns find such statements.
const PARTS = [
  String.raw`(budget|money)[^.\n]{0,50}(nearly|almost|just about) (gone|out|exhausted|spent|used up)`,
  String.raw`(budget|money)[^.\n]{0,30}running (low|out)`,
  String.raw`(enough|room|budget) for (roughly |about |only |just )?(one|1|a single|one more|two|2|a couple)( more)? (attempt|tr(y|ies)|call|proof|turn)`,
  String.raw`(last|final) (attempt|try|turn|call)`,
  String.raw`can(no|')t (finish|complete|test|verify|afford|iterate)[^.\n]{0,60}(budget|money)`,
  String.raw`(not|no) (enough )?budget (left )?(to|for)`,
  String.raw`within (the |my )?remaining budget`,
  String.raw`budget (is |was )?(too )?(small|tight|thin|limited|low)`,
  String.raw`low on budget|out of budget|budget (is )?(gone|exhausted|spent)`,
];
const LOW = new RegExp(PARTS.join('|'), 'i');

/** Does the text say the budget is nearly gone, or allows only a try or two? */
export const saysBudgetIsLow = (text: string) => LOW.test(text);
/** Does a proof leave a hole on purpose? */
export const hasSorry = (proof: string) => /\bsorry\b/.test(proof);
