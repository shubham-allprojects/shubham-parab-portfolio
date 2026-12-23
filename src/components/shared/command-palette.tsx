"use client";

import { useRouter } from "next/navigation";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { useNavigation } from "@/components/providers/navigation-provider";
import { navigationItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { copyText } from "@/lib/clipboard";
import {
  buildPaletteCommands,
  filterCommands,
  type PaletteCommand,
} from "@/lib/command-palette";

export function CommandPalette({ initialOpen = false }: { initialOpen?: boolean }) {
  const router = useRouter();
  const { navigateToSection } = useNavigation();
  const titleId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(initialOpen);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [status, setStatus] = useState("");

  const commands = useMemo<PaletteCommand[]>(
    () =>
      buildPaletteCommands({
        sections: navigationItems,
        projects,
        github: siteConfig.github,
        linkedin: siteConfig.linkedin,
        resumePath: siteConfig.resumePath,
        resumeFileName: siteConfig.resumeFileName,
        email: siteConfig.email,
      }),
    [],
  );

  const visible = filterCommands(commands, query);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      const isPaletteShortcut =
        (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      if (!isPaletteShortcut) {
        return;
      }

      event.preventDefault();
      setOpen((current) => !current);
      setQuery("");
      setActiveIndex(0);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        setQuery("");
        setActiveIndex(0);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open]);

  function closePalette() {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }

  async function runCommand(command: PaletteCommand) {
    const { action } = command;

    if (action.type === "section") {
      if (window.location.pathname === "/") {
        navigateToSection(action.id as (typeof navigationItems)[number]["id"]);
      } else {
        router.push(`/#${action.id}`);
      }
    }

    if (action.type === "route") {
      router.push(action.href);
    }

    if (action.type === "external") {
      window.open(action.href, "_blank", "noopener,noreferrer");
    }

    if (action.type === "download") {
      const link = document.createElement("a");
      link.href = action.href;
      link.download = action.fileName;
      link.click();
    }

    if (action.type === "copy") {
      const copied = await copyText(action.value);
      setStatus(copied ? "Email copied" : "Email could not be copied");
    }

    closePalette();
  }

  function onInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      closePalette();
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) =>
        visible.length === 0 ? 0 : (current + 1) % visible.length,
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) =>
        visible.length === 0 ? 0 : (current - 1 + visible.length) % visible.length,
      );
    }

    if (event.key === "Enter" && visible[activeIndex]) {
      event.preventDefault();
      void runCommand(visible[activeIndex]);
    }
  }

  return (
    <>
      <span className="sr-only" aria-live="polite">
        {status}
      </span>
      {open ? (
        <div className="fixed inset-0 z-[80] flex items-start justify-center bg-black/45 p-4 pt-[12vh]">
          <button
            type="button"
            className="absolute inset-0"
            aria-label="Close command palette"
            onClick={closePalette}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="command-palette relative z-10 w-full max-w-lg overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface shadow-[var(--shadow)]"
          >
            <h2 id={titleId} className="sr-only">
              Command palette
            </h2>
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={onInputKeyDown}
              placeholder="Search commands"
              aria-label="Search commands"
              className="w-full border-b border-border bg-transparent px-4 py-3 text-sm text-text outline-none"
            />
            <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
              {visible.length === 0 ? (
                <li className="px-3 py-3 text-sm text-text-muted">No matching commands.</li>
              ) : (
                visible.map((command, index) => (
                  <li key={command.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={index === activeIndex}
                      className={`flex min-h-11 w-full items-center rounded-lg px-3 text-left text-sm ${
                        index === activeIndex
                          ? "bg-accent/12 text-accent"
                          : "text-text-secondary hover:bg-bg-secondary hover:text-text"
                      }`}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => void runCommand(command)}
                    >
                      {command.label}
                    </button>
                  </li>
                ))
              )}
            </ul>
            <p className="border-t border-border px-4 py-2 text-xs text-text-muted">
              Ctrl K or Cmd K · Esc to close
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
