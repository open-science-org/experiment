# How it works

**The question:** for the same money, does research get further when ideas are shared at once and credit flows back to what they built on (OSO), than under traditional rules?

**One design, two ways to run it.** Every test has the same parts: a tree of ideas to find, a team of agents, a budget, and the rules. Traditional research and OSO differ only in the rules.

| | Simulation | AI models |
| --- | --- | --- |
| The ideas | made-up ideas in a generated graph | real theorems in Lean |
| Who does the work | simple formula agents | AI models (Claude, GPT, DeepSeek, …) |
| Does an attempt work? | a dice roll | Lean checks the proof |
| Cost | free, 100 runs in seconds | real money per call |

**The two sets of rules:**
- **Traditional:** ideas stay private until a big piece of work is finished. The author keeps all the credit.
- **OSO:** every idea is published at once. Each idea keeps a share α of the credit for its author (0.8), called the absorption rate; the rest flows back to the ideas it built on.

**What a test measures:** how far the team gets (the hardest idea found), the bounties it wins, the knowledge it finds (in bits), the money that takes, and how much is wasted on repeated work.

**Every test is planned before it runs:** the question, what is compared and what stays the same. The answer is worked out from every measure, never written by hand.

## Words

One word for each idea, used everywhere in this repository.

| Word | Meaning | Not |
| --- | --- | --- |
| **idea** | a node of the tree: something to find, built on earlier ideas. In Lean, a theorem or lemma | result, node |
| **target** | an idea with a bounty | |
| **bounty** | the reward posted on an idea | prize, reward |
| **mint** | the tokens each new idea earns its author | |
| **attempt** | one go at an idea; it costs money and works with some chance | try |
| **budget** / **money** | the total a funder spends / what an attempt costs | compute |
| **publish** | make an idea public; **sharing** is how much agents publish | |
| **take up** | learn a published idea so you can build on it; the trait is **reuse** | absorb |
| **flow-back** | credit passing from an idea to the ideas it built on | waterfall |
| **link weight** | how much an idea owes each parent | attribution weight |
| **level** | how far an idea is from the start; higher is harder | depth |
| **agent** | who does the work: a formula or an AI model | lab |
| **result** | what a test produces (a result card, the Results page) | |

## Read more

- [Equations](equations.md): every rule as a formula, on one page.
- [Model versions](model-versions.md): what changed in each version of the model; every result records the version it ran on.
- [Roadmap](roadmap.md): the goal, the question, the stages toward them, and what the work in hand serves.
- [The map](map.md): every planned comparison, grouped by the rule that was varied, with the conditions it was tested under and what has never been tested.
- [Scorecard](scorecard.md): what was predicted before each run, by the simulation or by a first look, beside what the run showed.
- [The design](design.md): the question, the rules compared, validity, plans, and what is [not yet measured](design.md#not-yet-measured).
- [The code at a glance](codebase.md): one diagram of the three parts (simulation, AI models on our Lean problems, harness check) and what they share.
- [Code guide](simulator.md): where the model lives in the code, configuration, plugins and tests.
- [The default settings](../config/scenarios/default.yaml), each with a comment.
- [The Lean experiment](lean-experiment.md): the AI-model tests: the problems and how they were chosen, the agents, setups, prompts and measures. Results: [AI agents on the Lean problems](ai-agent-results.md). Also: [timing of money against paying by earnings](funding-timing-test.md), with its results.
- [How a lab finds what is already proved](library-lookup.md): the harness looks the library up for the labs with no model call; why, how it is tested, and what a replay of real turns showed.
- [A lab's own notebook](lab-notebook.md): each lab keeps notes for itself, written in its normal reply and given back every turn; who pays, the tests, and what a replay of real turns showed.
- [The Lean problems](../lean/README.md): the problem set itself.
- [The repository](../README.md): commands, layout and the app.
