function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      return (
        <a key={i} href={href} className="font-medium text-accent hover:underline">
          {label}
        </a>
      );
    }
    return part;
  });
}

export default function MarkdownContent({ content }: { content: string }) {
  const lines = content.trim().split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={key++} className="mb-4 mt-8 text-xl font-bold text-foreground">
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      elements.push(
        <h3 key={key++} className="mb-3 mt-6 text-lg font-semibold text-foreground">
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i++;
      }
      const isChecklist = items.every((item) => item.startsWith("[ ] "));
      elements.push(
        isChecklist ? (
          <ul key={key++} className="my-4 space-y-2.5 text-muted">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  aria-hidden
                  className="mt-1 h-4 w-4 flex-shrink-0 rounded border-2 border-accent/40"
                />
                <span>{renderInline(item.slice(4))}</span>
              </li>
            ))}
          </ul>
        ) : (
          <ul key={key++} className="my-4 list-disc space-y-2 pl-6 text-muted">
            {items.map((item) => (
              <li key={item}>{renderInline(item)}</li>
            ))}
          </ul>
        )
      );
      continue;
    } else if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        if (!lines[i].includes("---")) {
          rows.push(
            lines[i]
              .split("|")
              .slice(1, -1)
              .map((c) => c.trim())
          );
        }
        i++;
      }
      if (rows.length > 0) {
        const [header, ...body] = rows;
        elements.push(
          <div key={key++} className="my-6 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-surface">
                  {header.map((cell) => (
                    <th key={cell} className="px-4 py-2 text-left font-semibold text-foreground">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((row) => (
                  <tr key={row.join()} className="border-b border-border">
                    {row.map((cell) => (
                      <td key={cell} className="px-4 py-2 text-muted">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      continue;
    } else if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s/, ""));
        i++;
      }
      elements.push(
        <ol key={key++} className="my-4 list-decimal space-y-2 pl-6 text-muted">
          {items.map((item) => (
            <li key={item}>{renderInline(item)}</li>
          ))}
        </ol>
      );
      continue;
    } else if (line.trim() === "") {
      // skip empty lines
    } else {
      elements.push(
        <p key={key++} className="my-4 leading-relaxed text-muted">
          {renderInline(line)}
        </p>
      );
    }
    i++;
  }

  return <div className="prose-custom">{elements}</div>;
}
