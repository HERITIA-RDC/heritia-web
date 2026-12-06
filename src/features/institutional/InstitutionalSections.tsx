import type { ContentBlock } from "./content";
import { DocumentText } from "./DocumentText";

type Section = { heading: ContentBlock; blocks: ContentBlock[] };

function splitSections(blocks: ContentBlock[]): { introduction: ContentBlock[]; sections: Section[] } {
  const introduction: ContentBlock[] = [];
  const sections: Section[] = [];
  for (const block of blocks) {
    if (block.type === "heading" && block.level === 2) {
      sections.push({ heading: block, blocks: [] });
    } else if (sections.length) {
      sections[sections.length - 1].blocks.push(block);
    } else {
      introduction.push(block);
    }
  }
  return { introduction, sections };
}

function SectionHeading({ block }: { block: ContentBlock }) {
  return <h2 id={block.id}>{block.text}</h2>;
}

export function InstitutionalSections({ blocks, kind }: { blocks: ContentBlock[]; kind: "about" | "mission" }) {
  const { introduction, sections } = splitSections(blocks);
  return (
    <div className={`heritia-institutional-sections heritia-institutional-sections--${kind}`}>
      {introduction.length > 0 && (
        <div className="heritia-institutional-intro" data-scroll-reveal="fade-up">
          <DocumentText blocks={introduction} />
        </div>
      )}
      {sections.map(({ heading, blocks: body }, index) => {
        const isAudience = kind === "about" && index === 3;
        const isPillars = kind === "mission" && index === 0;
        const isValues = kind === "mission" && index === 1;
        const isCommitment = kind === "mission" && index === 2;
        return (
          <section
            key={heading.id}
            className={`heritia-institutional-section${index % 2 ? " is-muted" : ""}${isCommitment ? " is-commitment" : ""}`}
            data-scroll-reveal="fade-up"
          >
            <div className="heritia-institutional-section__inner">
              <SectionHeading block={heading} />
              {isAudience ? (
                <>
                  <DocumentText blocks={body.slice(0, 1)} />
                  <ul className="heritia-audience-grid">
                    {body.slice(1).map((block, itemIndex) => <li key={itemIndex}>{block.text}</li>)}
                  </ul>
                </>
              ) : isPillars ? (
                <div className="heritia-pillar-grid">
                  {body.reduce<{ heading: ContentBlock; blocks: ContentBlock[] }[]>((items, block) => {
                    if (block.type === "heading" && block.level === 3) items.push({ heading: block, blocks: [] });
                    else if (items.length) items[items.length - 1].blocks.push(block);
                    return items;
                  }, []).map((pillar) => (
                    <article className="heritia-pillar" key={pillar.heading.id}>
                      <h3 id={pillar.heading.id}>{pillar.heading.text}</h3>
                      <DocumentText blocks={pillar.blocks} />
                    </article>
                  ))}
                </div>
              ) : isValues ? (
                <ul className="heritia-values-grid">
                  {body.map((block, itemIndex) => <li key={itemIndex}>{block.text}</li>)}
                </ul>
              ) : (
                <DocumentText blocks={body} />
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
