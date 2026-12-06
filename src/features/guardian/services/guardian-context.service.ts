import type {
  ExplorerContent,
  ExplorerTopic,
} from "@/features/explorer/types/explorer.types";
import type {
  ChronologyReference,
  HistoricalPeriod,
} from "@/features/chronology/types/chronology.types";
import type {
  MuseumCollection,
  MuseumObject,
  MuseumSnapshot,
} from "@/features/museum/types/museum.types";
import { topicById } from "@/features/explorer/data/explorer-catalog";
import type {
  GuardianConnection,
  GuardianContext,
  GuardianSource,
} from "../types/guardian.types";

export function editorialConnections(ids: string[]): GuardianConnection[] {
  return ids.flatMap((id) => {
    const topic = topicById.get(id);
    return topic
      ? [
          {
            entity: { id, title: topic.title, href: `/explorer/${topic.slug}` },
            relation: "Thème associé dans Explorer",
            nature: "editorial" as const,
            source: { reference: topic.source },
          },
        ]
      : [];
  });
}
export function explorerGuardianContext(
  topic: ExplorerTopic,
  content?: ExplorerContent,
): GuardianContext {
  return {
    currentModule: "Explorer",
    currentDomain: topic.group,
    currentEntity: {
      id: topic.id,
      title: topic.title,
      href: `/explorer/${topic.slug}`,
    },
    currentReading: content
      ? {
          id: content.id,
          title: content.title,
          text: [content.title, ...content.paragraphs].join("\n\n"),
          kind: content.kind,
          narrativeKind: content.narrativeKind,
        }
      : undefined,
    currentStory:
      content?.kind === "narrative"
        ? { id: content.id, title: content.title }
        : undefined,
    relatedEntities: editorialConnections(topic.relatedTopicIds),
    sourceReferences: [
      {
        reference: content?.source ?? topic.source,
        ...(content?.narrativeKind === "oral-tradition"
          ? { uncertainty: "oral-tradition" as const }
          : {}),
      },
    ],
    questions: topic.questions,
  };
}
export function chronologyGuardianContext(
  period?: HistoricalPeriod,
  reference?: ChronologyReference,
): GuardianContext {
  const entry = period ?? reference;
  return {
    currentModule: "Chronologie",
    currentEntity: entry
      ? { id: entry.id, title: entry.title, href: `/chronologie/${entry.slug}` }
      : undefined,
    currentPeriod: period
      ? { id: period.id, title: period.title, dates: period.dates }
      : undefined,
    currentReading: entry
      ? {
          id: `${entry.id}-orientation`,
          title: entry.title,
          text: [entry.description, period?.question]
            .filter(Boolean)
            .join("\n\n"),
          kind: "orientation",
        }
      : undefined,
    relatedEntities: editorialConnections(
      period?.relatedExplorerTopicIds ?? [],
    ),
    sourceReferences: entry ? [{ reference: entry.source }] : [],
    questions: period ? [period.question] : [],
  };
}
export function museumGuardianContext(
  selection: { id: string; title: string },
  data?: MuseumSnapshot,
  object?: MuseumObject,
  collection?: MuseumCollection,
  periods: HistoricalPeriod[] = [],
): GuardianContext {
  const currentCollection =
    collection ??
    data?.collections.find((item) => item.id === object?.collectionId);
  const currentMuseum = data?.institutions.find(
    (item) =>
      item.id === (object?.institutionId ?? currentCollection?.institutionId),
  );
  const source: GuardianSource = {
    reference: object?.source ??
      currentCollection?.source ?? {
        origin: "heritia-documentation",
        title: "heritia-docs",
        reference: "README.md · Patrimoine matériel",
      },
  };
  const relatedEntities: GuardianConnection[] = [];
  if (currentCollection && object)
    relatedEntities.push({
      entity: {
        id: currentCollection.id,
        title: currentCollection.title,
        href: `/musee/collections/${encodeURIComponent(currentCollection.id)}`,
      },
      relation: "Appartient à la collection",
      nature: "documented",
      source,
    });
  if (currentMuseum)
    relatedEntities.push({
      entity: { id: currentMuseum.id, title: currentMuseum.name },
      relation: "Conservé par",
      nature: "documented",
      source,
    });
  // Resolve only known destinations; an unknown entity ID must not become a guessed route.
  const topic = object?.explorerEntityId
    ? topicById.get(object.explorerEntityId)
    : undefined;
  if (topic)
    relatedEntities.push({
      entity: {
        id: topic.id,
        title: topic.title,
        href: `/explorer/${topic.slug}`,
      },
      relation: "Voir dans Explorer",
      nature: "documented",
      source,
    });
  const periodIds = object?.periodId
    ? [object.periodId]
    : (currentCollection?.periodIds ?? []);
  const relatedPeriods = periods.filter((period) =>
    periodIds.includes(period.id),
  );
  relatedPeriods.forEach((period) =>
    relatedEntities.push({
      entity: {
        id: period.id,
        title: period.title,
        href: `/chronologie/${period.slug}`,
      },
      relation: "Situer dans la Chronologie",
      nature: "documented",
      source,
    }),
  );
  return {
    currentModule: "Musée",
    currentDomain: selection.title,
    currentEntity: object
      ? { id: object.id, title: object.title }
      : currentCollection
        ? { id: currentCollection.id, title: currentCollection.title }
        : { id: selection.id, title: selection.title },
    currentObject: object,
    currentCollection,
    currentMuseum,
    currentPeriod:
      relatedPeriods.length === 1
        ? {
            id: relatedPeriods[0].id,
            title: relatedPeriods[0].title,
            dates: relatedPeriods[0].dates,
          }
        : undefined,
    currentReading: object?.description
      ? {
          id: object.id,
          title: object.title,
          text: object.description,
          kind: "article",
        }
      : currentCollection?.description
        ? {
            id: currentCollection.id,
            title: currentCollection.title,
            text: currentCollection.description,
            kind: "article",
          }
        : undefined,
    relatedEntities,
    sourceReferences: [source],
  };
}
