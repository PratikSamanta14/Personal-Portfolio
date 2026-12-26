import {
  FormEvent,
  KeyboardEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { motion } from "framer-motion";
import { CornerDownLeft, Terminal as TerminalIcon } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { SectionHeader } from "@/components/ui/SectionHeader";

type CommandName =
  | "help"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "github"
  | "contact"
  | "clear";

interface CommandMeta {
  name: CommandName;
  description: string;
}

const COMMANDS: CommandMeta[] = [
  { name: "help", description: "Display available commands." },
  { name: "about", description: "Show my introduction." },
  { name: "skills", description: "Show my technical skills." },
  { name: "projects", description: "Display my featured projects." },
  { name: "experience", description: "Show my professional experience." },
  { name: "github", description: "Open my GitHub profile." },
  { name: "contact", description: "Display my contact details." },
  { name: "clear", description: "Clear terminal output." },
];

interface OutputSegment {
  text: string;
  href?: string;
  tone?: "normal" | "accent" | "muted" | "error" | "heading";
}

interface OutputLine {
  segments: OutputSegment[];
}

interface TerminalBlock {
  id: string;
  command?: string;
  lines: OutputLine[];
  animateTyping?: boolean;
}

function line(
  text: string,
  tone: OutputSegment["tone"] = "normal"
): OutputLine {
  return { segments: [{ text, tone }] };
}

function findClosestCommand(input: string): CommandName | null {
  const clean = input.trim().toLowerCase();
  if (!clean) return null;

  const prefix = COMMANDS.find((c) => c.name.startsWith(clean));
  if (prefix) return prefix.name;

  let best: { name: CommandName; score: number } | null = null;
  for (const cmd of COMMANDS) {
    let matches = 0;
    for (const ch of clean) {
      if (cmd.name.includes(ch)) matches++;
    }
    const score = matches / Math.max(cmd.name.length, clean.length);
    if (score >= 0.55 && (!best || score > best.score)) {
      best = { name: cmd.name, score };
    }
  }
  return best ? best.name : null;
}

function toneClass(tone?: OutputSegment["tone"]): string {
  switch (tone) {
    case "heading":
      return "text-[#39ff14] font-semibold";
    case "accent":
      return "text-lime-300";
    case "muted":
      return "text-zinc-500";
    case "error":
      return "text-rose-400";
    default:
      return "text-zinc-200";
  }
}

function TypedLine({
  lineData,
  shouldAnimate,
  charBudget,
}: {
  lineData: OutputLine;
  shouldAnimate: boolean;
  charBudget: number;
}) {
  if (!shouldAnimate) {
    return (
      <div className="whitespace-pre-wrap break-words leading-relaxed">
        {lineData.segments.map((seg, idx) =>
          seg.href ? (
            <a
              key={idx}
              href={seg.href}
              target={seg.href.startsWith("http") ? "_blank" : undefined}
              rel={
                seg.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              className="text-[#39ff14] underline decoration-[#39ff14]/50 underline-offset-4 hover:text-lime-200 transition-colors"
            >
              {seg.text}
            </a>
          ) : (
            <span key={idx} className={toneClass(seg.tone)}>
              {seg.text}
            </span>
          )
        )}
      </div>
    );
  }

  let remaining = charBudget;

  return (
    <div className="whitespace-pre-wrap break-words leading-relaxed">
      {lineData.segments.map((seg, idx) => {
        if (remaining <= 0) return null;
        const slice = seg.text.slice(0, remaining);
        remaining -= slice.length;

        return seg.href ? (
          <a
            key={idx}
            href={seg.href}
            target={seg.href.startsWith("http") ? "_blank" : undefined}
            rel={
              seg.href.startsWith("http") ? "noopener noreferrer" : undefined
            }
            className="text-[#39ff14] underline decoration-[#39ff14]/50 underline-offset-4 hover:text-lime-200 transition-colors"
          >
            {slice}
          </a>
        ) : (
          <span key={idx} className={toneClass(seg.tone)}>
            {slice}
          </span>
        );
      })}
    </div>
  );
}

export function TerminalSection() {
  const { prefersReducedMotion } = useDeviceCapabilities();

  const [input, setInput] = useState("");
  const [caretPos, setCaretPos] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const [blocks, setBlocks] = useState<TerminalBlock[]>([
    {
      id: "boot-1",
      animateTyping: true,
      lines: [
        line("Pratik Samanta — Interactive Developer Terminal", "heading"),
        line(
          "Type 'help' and press Enter to explore, or press Tab to autocomplete.",
          "muted"
        ),
      ],
    },
  ]);

  const [typedChars, setTypedChars] = useState(0);
  const [activeTypingBlockId, setActiveTypingBlockId] = useState<string | null>(
    "boot-1"
  );

  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  const activeBlock = useMemo(
    () => blocks.find((b) => b.id === activeTypingBlockId) ?? null,
    [blocks, activeTypingBlockId]
  );

  const totalCharsInActiveBlock = useMemo(() => {
    if (!activeBlock) return 0;
    return activeBlock.lines.reduce(
      (sum, l) => sum + l.segments.reduce((s, seg) => s + seg.text.length, 0),
      0
    );
  }, [activeBlock]);

  useEffect(() => {
    if (!activeBlock) return;

    if (prefersReducedMotion) {
      setTypedChars(totalCharsInActiveBlock);
      setActiveTypingBlockId(null);
      return;
    }

    if (typedChars >= totalCharsInActiveBlock) {
      setActiveTypingBlockId(null);
      return;
    }

    const step = totalCharsInActiveBlock > 280 ? 6 : 3;
    const timer = window.setTimeout(() => {
      setTypedChars((prev) => Math.min(prev + step, totalCharsInActiveBlock));
    }, 14);

    return () => window.clearTimeout(timer);
  }, [activeBlock, typedChars, totalCharsInActiveBlock, prefersReducedMotion]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [blocks, typedChars]);

  const matchingCommands = useMemo(() => {
    const query = input.trim().toLowerCase();
    if (!query) return [];
    return COMMANDS.filter((c) => c.name.startsWith(query));
  }, [input]);

  const ghostCompletion = useMemo(() => {
    const trimmed = input.toLowerCase();
    if (!trimmed || trimmed.includes(" ")) return "";
    const match = COMMANDS.find(
      (c) => c.name.startsWith(trimmed) && c.name !== trimmed
    );
    return match ? match.name.slice(trimmed.length) : "";
  }, [input]);

  const pushBlock = useCallback(
    (command: string, lines: OutputLine[]) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setBlocks((prev) => [
        ...prev.map((b) => ({ ...b, animateTyping: false })),
        { id, command, lines, animateTyping: !prefersReducedMotion },
      ]);
      setTypedChars(0);
      setActiveTypingBlockId(prefersReducedMotion ? null : id);
    },
    [prefersReducedMotion]
  );

  const runCommand = useCallback(
    (rawInput: string) => {
      const trimmed = rawInput.trim();
      if (!trimmed) return;

      const cmd = trimmed.toLowerCase();
      setHistory((prev) => [trimmed, ...prev]);
      setHistoryIdx(-1);
      setInput("");
      setCaretPos(0);

      switch (cmd) {
        case "help": {
          pushBlock(trimmed, [
            line("Available commands:", "heading"),
            ...COMMANDS.map((c) => ({
              segments: [
                {
                  text: `  ${c.name.padEnd(12, " ")}`,
                  tone: "accent" as const,
                },
                { text: `— ${c.description}`, tone: "normal" as const },
              ],
            })),
            line(
              "Shortcuts: [Tab] autocomplete · [↑/↓] history · [Ctrl+L] clear",
              "muted"
            ),
          ]);
          break;
        }

        case "about": {
          const { identity, about } = portfolioConfig;
          pushBlock(trimmed, [
            line(`${identity.fullName} — ${identity.degreeTrack}`, "heading"),
            line(identity.intro, "normal"),
            ...about.paragraphs.map((p) => line(p, "muted")),
          ]);
          break;
        }

        case "skills": {
          const rows: OutputLine[] = [line("Technical Skills:", "heading")];
          for (const group of portfolioConfig.skills) {
            rows.push({
              segments: [
                { text: `  ${group.category}: `, tone: "accent" },
                {
                  text: group.items.map((i) => i.name).join(" · "),
                  tone: "normal",
                },
              ],
            });
          }
          pushBlock(trimmed, rows);
          break;
        }

        case "projects": {
          const rows: OutputLine[] = [line("Featured Projects:", "heading")];
          for (const proj of portfolioConfig.projects) {
            rows.push({
              segments: [
                { text: `  ▸ ${proj.title}`, tone: "accent" },
                { text: ` (${proj.category})`, tone: "muted" },
              ],
            });
            rows.push(line(`    ${proj.summary}`, "normal"));
            rows.push(line(`    Stack: ${proj.stack.join(", ")}`, "muted"));
            if (proj.publicationUrl) {
              rows.push({
                segments: [
                  { text: "    Publication: ", tone: "muted" },
                  { text: proj.publicationUrl, href: proj.publicationUrl },
                ],
              });
            }
          }
          pushBlock(trimmed, rows);
          break;
        }

        case "experience": {
          const rows: OutputLine[] = [
            line("Experience & Leadership:", "heading"),
          ];
          for (const exp of portfolioConfig.experience) {
            rows.push({
              segments: [
                { text: `  ▸ ${exp.role}`, tone: "accent" },
                {
                  text: ` @ ${exp.organization} (${exp.period})`,
                  tone: "normal",
                },
              ],
            });
            for (const bullet of exp.highlights ?? []) {
              rows.push(line(`    - ${bullet}`, "muted"));
            }
          }
          pushBlock(trimmed, rows);
          break;
        }

        case "github": {
          const { githubUsername, githubUrl } = portfolioConfig.social;
          const resolvedUrl = githubUsername
            ? `https://github.com/${githubUsername}`
            : githubUrl;

          // Trigger anchor navigation or provide direct clickable link (iframe safe)
          const linkEl = document.createElement("a");
          linkEl.href = resolvedUrl;
          linkEl.target = "_blank";
          linkEl.rel = "noopener noreferrer";
          linkEl.click();

          pushBlock(trimmed, [
            line(
              "GitHub profile ready — click the link below if a new tab did not open:",
              "accent"
            ),
            {
              segments: [
                { text: "  GitHub → ", tone: "normal" },
                { text: resolvedUrl, href: resolvedUrl },
              ],
            },
          ]);
          break;
        }

        case "contact": {
          const { email, githubUrl, linkedinUrl, location } =
            portfolioConfig.social;
          pushBlock(trimmed, [
            line("Contact Channels:", "heading"),
            email
              ? {
                  segments: [
                    { text: "  Email:    ", tone: "accent" },
                    { text: email, href: `mailto:${email}` },
                  ],
                }
              : line("  Email:    Not configured", "muted"),
            {
              segments: [
                { text: "  GitHub:   ", tone: "accent" },
                { text: githubUrl, href: githubUrl },
              ],
            },
            linkedinUrl
              ? {
                  segments: [
                    { text: "  LinkedIn: ", tone: "accent" },
                    { text: linkedinUrl, href: linkedinUrl },
                  ],
                }
              : line("  LinkedIn: Not configured in portfolio.ts", "muted"),
            line(`  Location: ${location}`, "normal"),
          ]);
          break;
        }

        case "clear": {
          setBlocks([]);
          setActiveTypingBlockId(null);
          setTypedChars(0);
          break;
        }

        default: {
          const suggestion = findClosestCommand(cmd);
          pushBlock(trimmed, [
            line(`Command not found: '${trimmed}'`, "error"),
            ...(suggestion
              ? [
                  {
                    segments: [
                      { text: "Did you mean '", tone: "muted" as const },
                      { text: suggestion, tone: "accent" as const },
                      {
                        text: "'? Type 'help' to list all commands.",
                        tone: "muted" as const,
                      },
                    ],
                  },
                ]
              : [line("Type 'help' to see available commands.", "muted")]),
          ]);
        }
      }
    },
    [pushBlock]
  );

  const applyAutocomplete = (targetCmd: string) => {
    setInput(targetCmd);
    setCaretPos(targetCmd.length);
    inputRef.current?.focus();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      setBlocks([]);
      setActiveTypingBlockId(null);
      return;
    }

    if (
      (e.key === "Tab" ||
        (e.key === "ArrowRight" && caretPos === input.length)) &&
      ghostCompletion
    ) {
      e.preventDefault();
      const completed = input + ghostCompletion;
      setInput(completed);
      setCaretPos(completed.length);
      return;
    }

    if (e.key === "Tab" && matchingCommands.length > 0) {
      e.preventDefault();
      applyAutocomplete(matchingCommands[0].name);
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(next);
      const value = history[next];
      setInput(value);
      setCaretPos(value.length);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = historyIdx - 1;
      if (next < 0) {
        setHistoryIdx(-1);
        setInput("");
        setCaretPos(0);
      } else {
        setHistoryIdx(next);
        const value = history[next];
        setInput(value);
        setCaretPos(value.length);
      }
    }
  };

  const handleSurfaceClick = () => {
    const selection = window.getSelection()?.toString();
    if (!selection) {
      inputRef.current?.focus();
    }
  };

  return (
    <section id="terminal" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          eyebrow="Interactive Shell"
          title="Developer Terminal"
          subtitle="A keyboard-driven shell connected to my portfolio data. Type a command, press Tab to autocomplete, or pick a quick command."
        />

        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          onClick={handleSurfaceClick}
          className="rounded-xl border border-[#39ff14]/40 bg-black font-mono shadow-[0_24px_64px_rgba(0,0,0,0.8)] overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-[#39ff14]/20 bg-[#050505]">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <TerminalIcon className="h-3.5 w-3.5 text-[#39ff14]" />
              <span>pratik@portfolio:~$</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {COMMANDS.map((cmd) => (
                <button
                  key={cmd.name}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    runCommand(cmd.name);
                    inputRef.current?.focus();
                  }}
                  data-cursor="interactive"
                  className="px-2.5 py-1 rounded border border-[#39ff14]/25 bg-[#39ff14]/5 hover:bg-[#39ff14]/15 text-[11px] text-[#39ff14] transition-colors whitespace-nowrap shrink-0"
                >
                  {cmd.name}
                </button>
              ))}
            </div>
          </div>

          {/* Output Buffer */}
          <div
            ref={outputRef}
            className="p-4 sm:p-5 h-80 sm:h-96 overflow-y-auto space-y-4 text-xs sm:text-sm bg-black"
          >
            {blocks.length === 0 && (
              <p className="text-zinc-500 text-xs">
                Terminal cleared. Type &apos;help&apos; to list commands.
              </p>
            )}

            {blocks.map((block) => {
              const isAnimating =
                block.id === activeTypingBlockId && Boolean(block.animateTyping);
              let budgetRemaining = isAnimating ? typedChars : Infinity;

              return (
                <div key={block.id} className="space-y-1.5">
                  {block.command && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[#39ff14] shrink-0">
                        pratik@portfolio:~$
                      </span>
                      <span className="text-white break-all">
                        {block.command}
                      </span>
                    </div>
                  )}

                  <div className="space-y-1">
                    {block.lines.map((l, idx) => {
                      const lineLength = l.segments.reduce(
                        (s, seg) => s + seg.text.length,
                        0
                      );
                      const lineBudget = Math.max(0, budgetRemaining);
                      if (isAnimating) {
                        budgetRemaining -= lineLength;
                      }
                      if (isAnimating && lineBudget <= 0) {
                        return null;
                      }

                      return (
                        <TypedLine
                          key={idx}
                          lineData={l}
                          shouldAnimate={isAnimating}
                          charBudget={lineBudget}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live Suggestions Strip */}
          {input.trim() && matchingCommands.length > 0 && (
            <div className="px-4 sm:px-5 py-2 border-t border-[#39ff14]/15 bg-[#040804] flex flex-wrap items-center gap-2 text-[11px]">
              <span className="text-zinc-500">Suggestions (Tab):</span>
              {matchingCommands.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    applyAutocomplete(c.name);
                  }}
                  className="px-2 py-0.5 rounded border border-[#39ff14]/30 text-[#39ff14] hover:bg-[#39ff14]/15 transition-colors"
                >
                  {c.name}
                </button>
              ))}
            </div>
          )}

          {/* Active Prompt Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 px-4 sm:px-5 py-3.5 border-t border-[#39ff14]/25 bg-black text-[11px] sm:text-sm"
          >
            <label
              htmlFor="terminal-command-input"
              className="text-[#39ff14] shrink-0 select-none"
            >
              pratik@portfolio:~$
            </label>

            <div className="relative flex-1 min-w-0 flex items-center">
              <div
                aria-hidden="true"
                className="pointer-events-none flex items-center whitespace-pre overflow-hidden font-mono text-white w-full"
              >
                <span>{input.slice(0, caretPos)}</span>
                <span
                  className={`inline-block w-[0.55em] h-[1.15em] align-middle ${
                    isFocused
                      ? "bg-[#39ff14] animate-terminal-blink"
                      : "border border-[#39ff14]/70"
                  }`}
                />
                <span>{input.slice(caretPos)}</span>
                {ghostCompletion && (
                  <span className="text-zinc-600">{ghostCompletion}</span>
                )}
                {!input && (
                  <span className="text-zinc-600 ml-1.5 truncate">
                    type &apos;help&apos;...
                  </span>
                )}
              </div>

              <input
                ref={inputRef}
                id="terminal-command-input"
                type="text"
                value={input}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                onChange={(e) => {
                  setInput(e.target.value);
                  setCaretPos(e.target.selectionStart ?? e.target.value.length);
                }}
                onSelect={(e) => {
                  const target = e.currentTarget;
                  setCaretPos(target.selectionStart ?? target.value.length);
                }}
                onKeyDown={handleKeyDown}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-label="Terminal command input"
                className="absolute inset-0 w-full bg-transparent text-transparent caret-transparent focus:outline-none font-mono"
              />
            </div>

            <button
              type="submit"
              aria-label="Run terminal command"
              className="inline-flex items-center gap-1 rounded border border-[#39ff14]/30 px-2.5 py-1 text-[11px] text-[#39ff14] hover:bg-[#39ff14]/15 transition-colors shrink-0 whitespace-nowrap"
            >
              <span className="hidden sm:inline">Enter</span>
              <CornerDownLeft className="h-3 w-3" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
