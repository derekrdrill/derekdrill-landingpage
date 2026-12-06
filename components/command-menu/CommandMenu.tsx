"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

import type { CommandItem } from "@/types/command";
import { commandMenuCopy } from "@/lib/constants/commandMenu";
import { useTheme } from "@/lib/hooks/useTheme";
import { commandMenuStyles } from "@/lib/styles/commandMenuStyles";

type CommandMenuProps = {
  items: readonly CommandItem[];
};

type CommandGroup = {
  label: string;
  entries: { item: CommandItem; index: number }[];
};

function filterItems(items: readonly CommandItem[], query: string) {
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return items;

  return items.filter((item) => {
    const haystack = [item.label, item.group, item.hint, ...(item.keywords ?? [])]
      .join(" ")
      .toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });
}

function groupItems(items: readonly CommandItem[]): CommandGroup[] {
  const groups: CommandGroup[] = [];
  items.forEach((item, index) => {
    const group = groups.find((entry) => entry.label === item.group);
    if (group) group.entries.push({ item, index });
    else groups.push({ label: item.group, entries: [{ item, index }] });
  });
  return groups;
}

const subscribeNoop = () => () => {};
const getIsMac = () => /Mac|iPhone|iPad/.test(navigator.userAgent);
const getServerIsMac = () => true;

export function CommandMenu({ items }: CommandMenuProps) {
  const router = useRouter();
  const { toggleTheme } = useTheme();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [status, setStatus] = useState("");
  const isMac = useSyncExternalStore(subscribeNoop, getIsMac, getServerIsMac);
  const baseId = useId();
  const listId = `${baseId}-list`;
  const optionId = (index: number) => `${baseId}-option-${index}`;

  const results = useMemo(() => filterItems(items, query), [items, query]);
  const groups = useMemo(() => groupItems(results), [results]);

  const open = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    setStatus("");
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      if (dialogRef.current?.open) close();
      else open();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  useEffect(() => {
    if (!isOpen) return;
    document
      .getElementById(`${baseId}-option-${activeIndex}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, isOpen, baseId]);

  const run = (item: CommandItem) => {
    const { action } = item;
    switch (action.type) {
      case "navigate":
        close();
        if (action.external) window.open(action.href, "_blank", "noopener,noreferrer");
        else router.push(action.href);
        break;
      case "toggle-theme":
        toggleTheme();
        close();
        break;
      case "copy":
        navigator.clipboard
          .writeText(action.value)
          .then(() => setStatus(commandMenuCopy.copied))
          .catch(() => setStatus(commandMenuCopy.copyFailed));
        break;
    }
  };

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const count = results.length;
    if (count === 0) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setActiveIndex((index) => (index + 1) % count);
        break;
      case "ArrowUp":
        event.preventDefault();
        setActiveIndex((index) => (index - 1 + count) % count);
        break;
      case "Home":
        event.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        event.preventDefault();
        setActiveIndex(count - 1);
        break;
      case "Enter":
        event.preventDefault();
        run(results[activeIndex]);
        break;
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        className={commandMenuStyles.trigger}
        aria-label={commandMenuCopy.triggerLabel}
        aria-keyshortcuts="Meta+K Control+K"
        aria-haspopup="dialog"
      >
        <FontAwesomeIcon icon={faMagnifyingGlass} className={commandMenuStyles.triggerIcon} />
        <kbd className={commandMenuStyles.triggerKbd}>{isMac ? "⌘K" : "Ctrl K"}</kbd>
      </button>

      <dialog
        ref={dialogRef}
        className={commandMenuStyles.dialog}
        aria-label={commandMenuCopy.dialogLabel}
        onClose={close}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {isOpen && (
          <div className={commandMenuStyles.panel}>
            <div className={commandMenuStyles.inputRow}>
              <FontAwesomeIcon
                icon={faMagnifyingGlass}
                className={commandMenuStyles.inputIcon}
              />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={results.length ? optionId(activeIndex) : undefined}
                placeholder={commandMenuCopy.placeholder}
                className={commandMenuStyles.input}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={onInputKeyDown}
              />
              <kbd className={commandMenuStyles.escKbd}>esc</kbd>
            </div>

            <div id={listId} role="listbox" className={commandMenuStyles.list}>
              {groups.length === 0 && (
                <p className={commandMenuStyles.empty}>{commandMenuCopy.empty}</p>
              )}
              {groups.map((group, groupIndex) => (
                <div
                  key={group.label}
                  role="group"
                  aria-labelledby={`${baseId}-group-${groupIndex}`}
                >
                  <p
                    id={`${baseId}-group-${groupIndex}`}
                    className={commandMenuStyles.groupLabel}
                  >
                    {group.label}
                  </p>
                  {group.entries.map(({ item, index }) => {
                    const isActive = index === activeIndex;
                    return (
                      <div
                        key={item.id}
                        id={optionId(index)}
                        role="option"
                        aria-selected={isActive}
                        className={`${commandMenuStyles.option} ${isActive ? commandMenuStyles.optionActive : commandMenuStyles.optionIdle}`}
                        onMouseMove={() => setActiveIndex(index)}
                        onClick={() => run(item)}
                      >
                        <span>{item.label}</span>
                        {item.hint && (
                          <span className={commandMenuStyles.optionHint}>{item.hint}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className={commandMenuStyles.footer}>
              <span>{commandMenuCopy.footerHint}</span>
              <span role="status" aria-live="polite" className={commandMenuStyles.status}>
                {status}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
