import { copyStyles } from "@/lib/styles/copyStyles";

type InlineCopyProps = {
  children: string;
};

function segments(text: string) {
  const parts: { type: "text" | "code"; value: string }[] = [];
  const pattern = /`([^`]+)`/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text))) {
    if (match.index > lastIndex) {
      parts.push({ type: "text", value: text.slice(lastIndex, match.index) });
    }
    parts.push({ type: "code", value: match[1] });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push({ type: "text", value: text.slice(lastIndex) });
  }

  return parts;
}

export function InlineCopy({ children }: InlineCopyProps) {
  return segments(children).map((part, index) =>
    part.type === "code" ? (
      <code key={`${part.value}-${index}`} className={copyStyles.inlineCode}>
        {part.value}
      </code>
    ) : (
      part.value
    ),
  );
}
