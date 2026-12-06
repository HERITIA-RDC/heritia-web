import type { ContentBlock } from "./content";

export function DocumentText({ blocks, skipTitle = false }: { blocks: ContentBlock[]; skipTitle?: boolean }) {
  return (
    <div className="heritia-document-text">
      {blocks.map((block, index) => {
        if (block.type === "paragraph") {
          return <p key={index}>{block.text.split("\n").map((line, i) => <span key={i}>{i > 0 && <br />}{line}</span>)}</p>;
        }
        if (skipTitle && block.level === 1) return null;
        if (block.level === 1) return <h1 id={block.id} key={index}>{block.text}</h1>;
        if (block.level === 2) return <h2 id={block.id} key={index}>{block.text}</h2>;
        return <h3 id={block.id} key={index}>{block.text}</h3>;
      })}
    </div>
  );
}
