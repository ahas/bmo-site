// The comparison of BMO with the agent products that, like it, take work from a chat or an issue and carry it
// toward a result, as the home page's matrix shows it: one column a product, each judged by its own official
// documentation as read on 28 November 2026. The models and coding agents BMO runs on are no column of it.
// A mark says what those documents state, never what a product lacks:
// - "yes": its documents describe the capability;
// - "partial": they describe part of it, and a footnote says which part;
// - "none": its documents were not found to describe it.
// BMO's column rests on its public repositories' READMEs and documents (bmo-receiver, bmo-telegram, bmo-discord,
// bmo-web, bmo-job, bmo-agency, bmo-testbed, bmo-brain). The words of each row and footnote are in src/i18n/, under
// `compare`.

export type Mark = "yes" | "partial" | "none";

export type Product = "devin" | "copilot" | "cursor" | "openhands";

export type Capability = "requests" | "finish" | "memory" | "team" | "models" | "selfHost";

export const PRODUCTS: Product[] = ["devin", "copilot", "cursor", "openhands"];

/** Each product by the name its own site gives it, the same in every language. */
export const NAMES: Record<Product, string> = {
  devin: "Devin",
  copilot: "GitHub Copilot cloud agent",
  cursor: "Cursor Cloud Agents",
  openhands: "OpenHands",
};

export interface Row {
  capability: Capability;
  others: Record<Product, Mark>;
  /** Where a row's answer is a list of products' names, each product's, shown under its mark. */
  via?: Record<Product, string>;
}

export const ROWS: Row[] = [
  {
    // BMO: bmo-telegram and bmo-discord are chat providers of the one receiver, and the console of bmo-web is a
    // room of its own.
    // Devin: https://docs.devin.ai/integrations/overview (sessions started from Slack and Microsoft Teams by tagging
    // @Devin, from Jira and Linear tickets, and from a pull request by commenting /devin).
    // GitHub Copilot cloud agent: https://docs.github.com/en/copilot/concepts/agent-capabilities/choosing-and-delegating-agent-work/about-copilot-integrations
    // (Microsoft Teams, Slack, Linear, Azure Boards and Jira) and
    // https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/changing-the-ai-model (an issue
    // assigned to Copilot on GitHub).
    // Cursor Cloud Agents: https://cursor.com/docs/cloud-agent (Slack, Microsoft Teams, Jira, Linear, and @cursor on a
    // GitHub pull request or issue).
    // OpenHands: https://docs.openhands.dev/llms.txt (GitHub issues through its software factory, the Slack app and
    // the Jira Cloud integration of OpenHands Cloud, Microsoft Teams channel commands for automations).
    capability: "requests",
    others: { devin: "yes", copilot: "yes", cursor: "yes", openhands: "yes" },
    via: {
      devin: "Slack, Microsoft Teams, Jira, Linear, GitHub",
      copilot: "GitHub, Slack, Microsoft Teams, Jira, Linear, Azure Boards",
      cursor: "Slack, Microsoft Teams, Jira, Linear, GitHub",
      openhands: "GitHub, Slack, Jira, Microsoft Teams",
    },
  },
  {
    // BMO: a request becomes a bmo-job item; bmo-agency runs a worker in the repository's checkout; bmo-testbed runs
    // the checks and deploys a release once its health check answers; the supervisor tells the room.
    // Devin: https://docs.devin.ai/_llms/en/cloud.txt (Testing & Video Recordings: tests a change end to end after
    // opening a pull request and sends a recording), https://docs.devin.ai/product-guides/skills.md (a skill that
    // deploys to an environment and reports the deployment's address) and
    // https://docs.devin.ai/onboard-devin/environment/testflight.md (iOS builds uploaded to TestFlight).
    // GitHub Copilot cloud agent: https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github
    // (runs tests and linters, opens one pull request a task, Agent Merge works on failed workflows and conflicts) -
    // in part.
    // Cursor Cloud Agents: https://cursor.com/docs/cloud-agent (build and test in their own machine, merge-ready
    // pull requests) - in part.
    // OpenHands: https://docs.openhands.dev/openhands/usage/use-cases/software-factory.md (a GitHub issue to a
    // tested, reviewed pull request, merged when acceptance checks pass) - in part.
    // None of the other three was found to document deploying, in a search of its whole documentation.
    capability: "finish",
    others: { devin: "yes", copilot: "partial", cursor: "partial", openhands: "partial" },
  },
  {
    // BMO: bmo-brain keeps each agent's memories as versioned rows about people, rooms and situations, recalled on
    // every turn and run.
    // Devin: https://docs.devin.ai/product-guides/memory (preferences, corrections and lessons carried into later
    // sessions).
    // GitHub Copilot cloud agent: https://docs.github.com/en/copilot/concepts/prompting-and-context/copilot-memory
    // (repository facts and personal preferences remembered across sessions).
    // Cursor Cloud Agents: https://cursor.com/docs/rules (rules people write, in every run, Cloud Agents among
    // them; its memories address leads to rules; the journal of https://cursor.com/docs/agent-sdk/reference/memory.md
    // belongs to bots built on its Agent SDK) - in part.
    // OpenHands: https://docs.openhands.dev/sdk/guides/persistent-memory.md (an opt-in memory that survives across
    // conversations).
    capability: "memory",
    others: { devin: "yes", copilot: "yes", cursor: "partial", openhands: "yes" },
  },
  {
    // BMO: a supervisor in the room files the work, and bmo-agency runs it on the agents of a role - worker, builder,
    // scout and the rest - each its own seat (docs/supervisors.md, docs/role-agents.md of bmo-agency).
    // Devin: https://docs.devin.ai/_llms/en/cloud.txt (Devin Bots plan the work and start Devin sessions; Devin
    // orchestrates managed sessions in parallel).
    // GitHub Copilot cloud agent: https://docs.github.com/en/copilot/concepts/customizations/custom-agents (custom
    // agents as specialist roles, a main agent delegating to subagents).
    // Cursor Cloud Agents: https://cursor.com/docs/subagents (subagents with their own prompts, tools and models,
    // in Cloud Agents too).
    // OpenHands: https://docs.openhands.dev/llms.txt (the SDK's sub-agents; the software factory's triage,
    // developer, reviewer and watchdog).
    capability: "team",
    others: { devin: "yes", copilot: "yes", cursor: "yes", openhands: "yes" },
  },
  {
    // BMO: every agent names its provider and model, and fallback roads asked in order where its own cannot answer
    // for a clear reason: switched off, no credential, its balance spent, signed out, or at a limit
    // (docs/role-agents.md of bmo-agency, 「An agent's fallback roads」).
    // Devin: https://docs.devin.ai/cli/adaptive.md (a model chosen with /model, or Adaptive routing by task) - in part.
    // GitHub Copilot cloud agent: https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/changing-the-ai-model
    // and https://docs.github.com/en/copilot/concepts/models/auto-model-selection (Auto chooses by real-time system
    // health and availability).
    // Cursor Cloud Agents: https://cursor.com/docs/cloud-agent and https://cursor.com/docs/cursor-router (a curated
    // selection of models, Auto routing by task) - in part.
    // OpenHands: https://docs.openhands.dev/sdk/guides/llm-fallback.md (alternate models tried when the primary
    // fails with a transient error).
    capability: "models",
    others: { devin: "partial", copilot: "yes", cursor: "partial", openhands: "yes" },
  },
  {
    // BMO: every unit is its own MIT-licensed repository, run on the owner's machines (README of bmo).
    // Devin: https://docs.devin.ai/cloud/outposts/overview.md (commands, edits and repository access on your
    // machines; the agent loop stays in Devin's cloud) - in part.
    // GitHub Copilot cloud agent: https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github
    // (GitHub Actions sessions on self-hosted runners) - in part.
    // Cursor Cloud Agents: https://cursor.com/docs/cloud-agent (Self-Hosted Machines for tool execution) - in part.
    // OpenHands: https://docs.openhands.dev/llms.txt (self-hosted installation; OpenHands Enterprise on your own
    // infrastructure).
    capability: "selfHost",
    others: { devin: "partial", copilot: "partial", cursor: "partial", openhands: "yes" },
  },
];
