export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "steps"; items: { title: string; body: string }[] };

export type Article = {
  slug: string;
  title: string;
  description: string;
  published: string;
  publishedLabel: string;
  blocks: ArticleBlock[];
};

export const articles: Article[] = [
  {
    slug: "shipping-liojastip-with-coding-agents",
    title: "Shipping a four-month rebuild in three weeks with coding agents",
    description:
      "How coding agents changed my part of the LioJastip rebuild at Lion Parcel, and the things I still check by hand before anything ships.",
    published: "2026-12-21",
    publishedLabel: "21 December 2026",
    blocks: [
      {
        type: "p",
        text: "In late 2026 I worked on the rebuild of LioJastip, the Lion Parcel app jastip sellers use to turn WhatsApp group orders into invoices, payment tracking and shipping labels. The plan said about four months. The core shipped in about three weeks, and LioJastip went live at IMBEX 2026 in Jakarta.",
      },
      {
        type: "p",
        text: "A team built it, not me alone. This is about my part, the frontend of the seller app and the buyer checkout, and about how coding agents changed the way I did it. It is not a story about AI writing the app. It is a story about a routine that let me move fast without shipping code I could not explain.",
      },
      { type: "h2", text: "What the work looked like" },
      {
        type: "p",
        text: "Most of the app is money and paperwork. Sellers bill customers with a down payment, then installments, then a settlement. Insurance and shipping adjustments change the total. Buyers open a checkout link, fill in an address, pick a courier and pay. Around that sit dozens of screens: an order table for desktop, a different layout for phones, filters, bulk actions, label previews. Every screen had a Figma design, and the calculations had to be right to the rupiah.",
      },
      {
        type: "p",
        text: "That mix suits agents well. A lot of the work is careful but repetitive, and the risky parts are easy to name.",
      },
      { type: "h2", text: "The routine" },
      {
        type: "steps",
        items: [
          {
            title: "Ticket first",
            body: "I read the Jira story, the acceptance criteria and the Figma before opening the editor, and I give the agent the same ticket so we work from the same text. When a criterion can be read two ways, I ask the PM instead of letting the agent guess.",
          },
          {
            title: "Map the change before making it",
            body: "GitNexus and Serena show me every caller and flow a change touches. When we renamed routes, for example, I checked that old links people had already shared still opened the right page before moving on.",
          },
          {
            title: "Let the agent write the first draft",
            body: "Codex, OpenCode or Claude writes the first version and its tests. I tell it what not to touch, and afterwards I go through the diff and delete anything it added on its own. Agents like to improve the code next door; the ticket did not ask for that.",
          },
          {
            title: "Review it like a stranger's pull request",
            body: "I read every line, run the Vitest suite, and click through the change on a desktop and on a phone. One table looked fine on desktop and overflowed on a phone, and the bill total sat under the bottom navigation. No test caught that. Opening it on a phone did.",
          },
          {
            title: "Give QA something to follow",
            body: "Each change goes out with the acceptance criteria mapped to what changed and a short list of smoke-test steps.",
          },
        ],
      },
      { type: "h2", text: "Where agents saved the most time" },
      {
        type: "ul",
        items: [
          "Scaffolding screens from a Figma design, including the desktop and mobile variants of the same view.",
          "Forms: React Hook Form and Zod wiring, validation messages, and the edge cases around phone numbers.",
          "Unit tests for calculation functions, where listing cases is tedious and missing one is expensive.",
          "Reading unfamiliar code: tracing which change introduced a behavior and why, before touching it.",
        ],
      },
      { type: "h2", text: "What I still check by hand" },
      {
        type: "ul",
        items: [
          "Money. Down payments, installments, insurance, shipping adjustments and rounding. A one-rupiah rounding difference is still a bug the customer sees.",
          "Scope. Anything outside the ticket gets reverted, even when it looks like an improvement.",
          "What the acceptance criteria do not mention: old links, state after a refresh, and what happens when the API says the thing the user picked is no longer available.",
          "My own understanding. If I cannot explain a line in review, it does not ship.",
        ],
      },
      { type: "h2", text: "What I am still figuring out" },
      {
        type: "p",
        text: "I am still learning when to split a task across several agents and when it is quicker to write the code myself. Small, well-described tickets go fastest. Vague ones go fastest when I make them less vague first.",
      },
      {
        type: "p",
        text: "If you are trying this on a team: give the agent the context you would give a new teammate, keep the tasks small, and treat everything it writes as a draft until you have read it and seen it work.",
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
