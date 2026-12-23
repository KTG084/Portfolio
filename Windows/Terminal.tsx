"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import WindowControl from "@/components/WindowControl";
import WindowWrapper from "@/HOC/WindowWrapper";
import { profile, projects, skills, socials } from "@/data/portfolio";
import { openNode } from "@/lib/actions";
import { projectFolder } from "@/lib/files";
import useSystemStore, { wallpapers } from "@/store/system";
import useWindowStore from "@/store/window";

const PROMPT = `visitor@${profile.shortName.toLowerCase()} ~ %`;

const Skills = () => (
  <dl className="term-table">
    {skills.map(({ category, items }) => (
      <div key={category}>
        <dt>✓ {category}</dt>
        <dd>{items.join(", ")}</dd>
      </div>
    ))}
  </dl>
);

const Table = ({ rows }: { rows: [string, string][] }) => (
  <dl className="term-table">
    {rows.map(([a, b]) => (
      <div key={a}>
        <dt>{a}</dt>
        <dd>{b}</dd>
      </div>
    ))}
  </dl>
);

type Command = { help: string; hidden?: boolean; args?: () => string[]; run: (arg: string) => ReactNode };

const commands: Record<string, Command> = {
  help: {
    help: "List the commands",
    run: () => (
      <Table
        rows={[
          ...Object.entries(commands)
            .filter(([, c]) => !c.hidden)
            .map(([name, c]): [string, string] => [c.args ? `${name} <name>` : name, c.help]),
          ["Tab, ↑, ↓", "Complete a command, or go through earlier ones"],
        ]}
      />
    ),
  },
  about: { help: `Who is ${profile.shortName}?`, run: () => profile.about.map((p) => <p key={p}>{p}</p>) },
  skills: { help: "Show the tech stack", run: () => <Skills /> },
  projects: {
    help: "List the projects",
    run: () => <Table rows={projects.map((p) => [p.slug, `${p.name} (${p.stack.slice(0, 3).join(", ")})`])} />,
  },
  open: {
    help: "Open a project folder, such as: open rag",
    args: () => projects.map((p) => p.slug),
    run: (arg) => {
      const project = arg && projects.find((p) => p.slug === arg || p.name.toLowerCase().includes(arg));
      if (!project) return <p>{arg ? `No project called “${arg}”.` : "Open what?"} Type “projects” to see the names.</p>;
      openNode(projectFolder(project));
      return <p>Opening {project.name}…</p>;
    },
  },
  resume: {
    help: "Open a resume: resume sde, or resume da",
    args: () => ["sde", "da"],
    run: (arg) => {
      useWindowStore.getState().openWindow(arg === "da" ? "resumeDA" : "resume");
      return <p>Opening the resume…</p>;
    },
  },
  contact: {
    help: "Show ways to get in touch",
    run: () => <Table rows={[["Email", profile.email], ...socials.map((s): [string, string] => [s.text, s.link])]} />,
  },
  wallpaper: {
    help: `Switch to ${wallpapers.map((w) => w.id).join(", ")}`,
    args: () => wallpapers.map((w) => w.id),
    run: (arg) => {
      const match = wallpapers.find((w) => w.id === arg);
      if (!match) return <p>Try: {wallpapers.map((w) => `wallpaper ${w.id}`).join(", ")}</p>;
      useSystemStore.getState().setWallpaper(match.id);
      return <p>Wallpaper set to {match.name}.</p>;
    },
  },
  neofetch: {
    help: "System info, sort of",
    run: () => (
      <div className="neofetch">
        <pre aria-hidden>{" ______\n|      |\n| >_   |\n|______|\n  _||_\n |____|"}</pre>
        <Table
          rows={[
            ["Host", profile.name],
            ["Role", profile.role],
            ["Location", profile.location],
            ["Projects", String(projects.length)],
            ["Skills", String(skills.reduce((n, s) => n + s.items.length, 0))],
            ["Built with", "Next.js, Tailwind CSS, GSAP, Zustand"],
          ]}
        />
      </div>
    ),
  },
  clear: { help: "Clear the screen", run: () => null },
  exit: {
    help: "Close the terminal",
    run: () => {
      useWindowStore.getState().closeWindow("terminal");
      return null;
    },
  },
  ls: { help: "", hidden: true, run: () => <p>{projects.map((p) => p.slug).join("   ")}</p> },
  whoami: { help: "", hidden: true, run: () => <p>visitor (hopefully a recruiter)</p> },
  date: { help: "", hidden: true, run: () => <p>{new Date().toString()}</p> },
  sudo: {
    help: "",
    hidden: true,
    run: (arg) => {
      if (!arg.startsWith("hire")) return <p>Permission denied. There is one exception: sudo hire {profile.shortName.toLowerCase()}</p>;
      useWindowStore.getState().openWindow("contact");
      return <p>Permission granted. Opening the contact window…</p>;
    },
  },
};

type Line = { id: number; input: string; output: ReactNode };

const FIRST_LINE: Line = { id: 0, input: "skills", output: <Skills /> };

const Terminal = () => {
  const { isOpen, isMinimized } = useWindowStore((s) => s.windows.terminal);
  const [lines, setLines] = useState<Line[]>([FIRST_LINE]);
  const [input, setInput] = useState("");
  const [past, setPast] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // No auto-focus on touch screens: it would pop the keyboard over the content.
    if (isOpen && !isMinimized && window.matchMedia("(hover: hover)").matches) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [isOpen, isMinimized]);

  useEffect(() => {
    if (lines.length > 1) bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    setInput("");
    setCursor(null);
    if (!text) return;
    setPast((p) => [...p, text]);

    const [name, ...rest] = text.toLowerCase().split(/\s+/);
    if (name === "clear") return setLines([]);
    const command = Object.hasOwn(commands, name) ? commands[name] : undefined;
    const output = command ? command.run(rest.join(" ")) : <p>command not found: {name}. Type “help” to see what works.</p>;
    setLines((l) => [...l, { id: (l.at(-1)?.id ?? 0) + 1, input: text, output }]);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Tab" && !e.shiftKey && input) {
      const [name, arg] = input.toLowerCase().split(/\s+/);
      const pool = arg === undefined ? Object.keys(commands).filter((c) => !commands[c].hidden) : (commands[name]?.args?.() ?? []);
      const hit = pool.find((option) => option.startsWith(arg ?? name));
      if (!hit) return;
      e.preventDefault();
      setInput(arg === undefined ? `${hit}${commands[hit].args ? " " : ""}` : `${name} ${hit}`);
    } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      if (!past.length) return;
      e.preventDefault();
      const next = (cursor ?? past.length) + (e.key === "ArrowUp" ? -1 : 1);
      if (next >= past.length) {
        setCursor(null);
        setInput("");
      } else {
        const i = Math.max(0, next);
        setCursor(i);
        setInput(past[i]);
      }
    }
  };

  return (
    <>
      <div className="window-header">
        <WindowControl target="terminal" />
        <h2>Terminal</h2>
      </div>

      <div
        ref={bodyRef}
        className="window-body terminal"
        onClick={() => {
          if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
        }}
      >
        <p className="hint">Type “help” to see what you can do here.</p>
        <div role="log" aria-live="polite">
          {lines.map((line) => (
            <div key={line.id} className="term-line">
              <p>
                <span className="prompt">{PROMPT}</span> {line.input}
              </p>
              {line.output}
            </div>
          ))}
        </div>
        <form onSubmit={submit}>
          <label htmlFor="terminal-input" className="prompt">{PROMPT}</label>
          <input
            id="terminal-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            aria-label="Terminal command"
          />
        </form>
      </div>
    </>
  );
};

export default WindowWrapper(Terminal, "terminal", "Terminal");
