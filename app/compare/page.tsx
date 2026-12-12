import type { Metadata } from "next";
import Link from "next/link";
import { getTools } from "@/lib/tools";

export const metadata: Metadata = {
  title: "DesignAgent and the Figma MCP server, compared",
  description:
    "Both let Claude work in Figma. DesignAgent runs on your computer with no usage limits; Figma's server reaches further across your team's files. Here is how they differ.",
  alternates: { canonical: "/compare" },
};

/** When the Figma column was last checked against Figma's own help pages. */
const CHECKED = "11 December 2026";

const FIGMA_PLUGIN_URL =
  "https://www.figma.com/community/plugin/1604428052675393154/designagent-claude-bridge";

const SOURCES = [
  {
    label: "Get started with the Figma MCP server",
    href: "https://help.figma.com/hc/en-us/articles/32132100833559-Get-started-with-the-Figma-MCP-server",
  },
  { label: "Tools and example prompts", href: "https://help.figma.com/hc/en-us/articles/42495147242903" },
  { label: "Figma MCP server FAQs", href: "https://help.figma.com/hc/en-us/articles/39252411778583" },
  { label: "Write to canvas", href: "https://help.figma.com/hc/en-us/articles/42495251338775" },
];

function rows(toolCount: number): { topic: string; ours: string; theirs: string }[] {
  return [
    {
      topic: "Where it runs",
      ours: "On your computer, through a plugin you open in your Figma file.",
      theirs: "On Figma's servers. A second, smaller version runs inside the Figma desktop app.",
    },
    {
      topic: "Works with",
      ours: "Claude Code.",
      theirs: "Claude, ChatGPT, Cursor, VS Code, Codex, Xcode and others.",
    },
    {
      topic: "Usage limits",
      ours: "None.",
      theirs:
        "With a Full or Dev seat: 200 calls a day on Professional and Organization, 600 on Enterprise. With a View or Collab seat: 20 a month. Looking at a design counts as a call.",
    },
    {
      topic: "Cost of editing the canvas",
      ours: "Free.",
      theirs:
        "Free while it is in beta. Figma says it will become paid, based on usage. Not available on the Starter plan.",
    },
    {
      topic: "Uses what you have selected",
      ours: "Yes. Select something and ask.",
      theirs: "Only in the desktop version, which can't edit. Otherwise you paste a link to the layer.",
    },
    {
      topic: "How Claude edits",
      ours: `${toolCount} named actions, such as “create a frame” or “set auto layout”, so the same request gives the same result.`,
      theirs: "One general tool, use_figma, that runs code Claude writes on the spot.",
    },
    {
      topic: "Web page to Figma",
      ours: "Turns HTML into layers with auto layout and grids, linked to your variables and styles where they match.",
      theirs:
        "Captures a running app into layers. A newer HTML import is rolling out; it makes plain layers without variables or libraries.",
    },
    {
      topic: "Fonts",
      ours: "Any font your Figma can use.",
      theirs: "Fonts uploaded to your Figma account. Fonts installed on your computer aren't available.",
    },
    {
      topic: "Design system",
      ours: "The variables, styles and components in the file you have open.",
      theirs: "Searches every library your team has connected, and links components to code with Code Connect.",
    },
    {
      topic: "Hand-off to code",
      ours: "Writes your colours, type and components into a spec in your project, then builds from it.",
      theirs: "Gives Claude the layer details and a React and Tailwind starting point.",
    },
    {
      topic: "Motion",
      ours: "Applies animations and exports MP4, WebM or GIF. In beta.",
      theirs: "Reads animations as CSS and exports MP4.",
    },
    {
      topic: "Comments",
      ours: "Not supported.",
      theirs: "Reads comment threads.",
    },
    {
      topic: "FigJam and Slides",
      ours: "Not supported.",
      theirs: "Supported, including diagrams from a description.",
    },
    {
      topic: "Generated images",
      ours: "Not supported.",
      theirs: "Supported, using Figma AI credits.",
    },
  ];
}

const PICK = [
  {
    title: "Pick DesignAgent when",
    points: [
      "You go back and forth a lot: build, look, fix, look again.",
      "You want Claude to work on whatever you have selected.",
      "You want nothing to leave your computer except what Claude itself reads.",
      "You are on a View seat or the Starter plan.",
    ],
  },
  {
    title: "Pick Figma's server when",
    points: [
      "You use ChatGPT, Cursor or another tool instead of Claude Code.",
      "Your components live in shared libraries and are linked to code.",
      "You work in FigJam or Slides, or need to read comments.",
      "You can't keep a plugin open in the file.",
    ],
  },
];

export default function Compare() {
  const toolCount = getTools("designagent-figma")?.reduce((n, g) => n + g.tools.length, 0) ?? 0;

  return (
    <>
      <section className="py-[clamp(64px,12vh,160px)]">
        <p className="text-eyebrow animate-rise">Compare</p>
        <h1 className="text-display-lg animate-rise mt-6 max-w-[14ch] text-balance text-on-surface">
          DesignAgent and the Figma MCP server.
        </h1>
        <p className="text-body-lg animate-rise delay-1 mt-[clamp(28px,4vh,48px)] max-w-[44ch] text-on-surface-muted">
          Both let Claude read and edit your Figma file. DesignAgent runs on
          your computer and never counts your requests. Figma&apos;s server
          works with more tools and reaches across your team&apos;s libraries.
          You can install both.
        </p>
      </section>

      <section className="border-t border-border py-[clamp(56px,9vh,112px)]">
        <p className="text-eyebrow">Side by side</p>
        <h2 className="text-heading-lg mt-4 mb-[clamp(32px,5vh,64px)] max-w-[18ch] text-balance text-on-surface">
          What each one does.
        </h2>
        <div className="card card-plain overflow-x-auto" data-reveal>
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="text-label-md w-[22%] p-6 text-on-surface-subtle">
                  <span className="sr-only">Topic</span>
                </th>
                <th scope="col" className="text-heading-sm w-[39%] p-6 text-on-surface">
                  DesignAgent
                </th>
                <th scope="col" className="text-heading-sm w-[39%] p-6 text-on-surface">
                  Figma MCP server
                </th>
              </tr>
            </thead>
            <tbody>
              {rows(toolCount).map((row) => (
                <tr key={row.topic} className="border-b border-border align-top last:border-b-0">
                  <th scope="row" className="text-label-md p-6 leading-[1.4] text-on-surface">
                    {row.topic}
                  </th>
                  <td className="text-body-sm p-6 text-on-surface-muted">{row.ours}</td>
                  <td className="text-body-sm p-6 text-on-surface-muted">{row.theirs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-body-sm mt-6 max-w-[70ch] text-on-surface-subtle">
          The Figma column was checked against Figma&apos;s help pages on {CHECKED}. Figma
          says its limits and tools can change, so check there for the latest:{" "}
          {SOURCES.map((source, i) => (
            <span key={source.href}>
              <a
                href={source.href}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-[3px] transition-colors hover:text-on-surface"
              >
                {source.label}
              </a>
              {i < SOURCES.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </section>

      <section className="border-t border-border py-[clamp(56px,9vh,112px)]">
        <p className="text-eyebrow">Which one</p>
        <h2 className="text-heading-lg mt-4 mb-[clamp(32px,5vh,64px)] max-w-[18ch] text-balance text-on-surface">
          It depends on how you work.
        </h2>
        <div className="grid gap-3 lg:grid-cols-2">
          {PICK.map((card) => (
            <div key={card.title} className="card flex flex-col gap-6 p-7" data-reveal>
              <h3 className="text-heading-md text-on-surface">{card.title}</h3>
              <ul className="flex flex-col gap-3">
                {card.points.map((point) => (
                  <li key={point} className="text-body-md border-t border-border pt-3 text-on-surface-muted">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a
            href={FIGMA_PLUGIN_URL}
            target="_blank"
            rel="noreferrer"
            data-magnetic
            className="text-label-lg rounded-full bg-primary px-6 py-3.5 text-on-primary transition-colors hover:bg-primary-hover"
          >
            Get the Figma plugin
          </a>
          <Link
            href="/#start"
            className="text-label-lg text-on-surface-muted transition-colors hover:text-on-surface"
          >
            How to set it up <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
