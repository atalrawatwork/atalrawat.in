import type { Block } from "@/lib/blog";

export default function PostBody({ blocks }: { blocks: readonly Block[] }) {
  return (
    <div className="prose-x">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h2": return <h2 key={i}>{b.text}</h2>;
          case "h3": return <h3 key={i}>{b.text}</h3>;
          case "p": return <p key={i}>{b.text}</p>;
          case "ul": return <ul key={i}>{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
          case "ol": return <ol key={i}>{b.items.map((x) => <li key={x}>{x}</li>)}</ol>;
          case "code":
            return (
              <pre key={i} className="mb-5 overflow-x-auto rounded-lg bg-[#1a1626] p-4 text-sm leading-6 text-gray-100">
                <code>{b.code}</code>
              </pre>
            );
          case "note":
            return (
              <p key={i} className="!mb-5 rounded-lg border-l-4 border-primary bg-primary-tint px-4 py-3 text-sm !text-gray-800">
                <strong>Note: </strong>{b.text}
              </p>
            );
        }
      })}
    </div>
  );
}
