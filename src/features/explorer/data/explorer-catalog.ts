import { explorerMenu } from "@/shared/components/navigation/Navbar/config/explorer";
import type { ExplorerTopic, SourceReference } from "../types/explorer.types";

const navigationSource: SourceReference = {
  title: "MASTER BLUEPRIN5 NAVIGATION.pdf",
  section: "Explorer",
  nature: "cadrage",
};

type TopicEditorial = Pick<
  ExplorerTopic,
  "domain" | "relatedTopicIds" | "questions" | "keywords"
>;

// Ces relations relient des thèmes documentés par la navigation HERITIA.
// Elles n'affirment aucune relation entre des personnes ou lieux précis.
const editorial: Record<string, TopicEditorial> = {
  history: {
    domain: "history",
    relatedTopicIds: ["kingdoms", "colonial-era-independence", "peoples"],
    questions: [
      "Quelles sources permettent de suivre les grandes périodes ?",
      "Comment les récits et les territoires se répondent-ils ?",
    ],
    keywords: ["chronologie", "périodes", "mémoire"],
  },
  kingdoms: {
    domain: "kingdoms",
    relatedTopicIds: ["history", "geography", "peoples", "languages"],
    questions: [
      "Où situer les royaumes dans les sources disponibles ?",
      "Quels peuples, langues et patrimoines leur sont associés ?",
    ],
    keywords: ["kongo", "civilisations", "royaume"],
  },
  "colonial-era-independence": {
    domain: "history",
    relatedTopicIds: ["history", "geography", "heritage"],
    questions: [
      "Quels événements et témoignages permettent de comprendre cette période ?",
      "Comment relier chronologie et mémoire des lieux ?",
    ],
    keywords: ["colonisation", "indépendance"],
  },
  peoples: {
    domain: "peoples",
    relatedTopicIds: ["languages", "geography", "traditions"],
    questions: [
      "Comment documenter les histoires des communautés sans les figer ?",
      "Quelles langues et traditions traversent leurs récits ?",
    ],
    keywords: ["communautés", "transmission"],
  },
  languages: {
    domain: "languages",
    relatedTopicIds: ["peoples", "traditions", "music"],
    questions: [
      "Quels récits et savoirs les langues transmettent-elles ?",
      "Quelles sources écrites ou orales seront disponibles ?",
    ],
    keywords: ["linguistique", "oralité"],
  },
  geography: {
    domain: "territories",
    relatedTopicIds: ["peoples", "kingdoms", "nature"],
    questions: [
      "Comment relier un lieu à ses récits et à ses habitants ?",
      "Quelles données vérifiées permettront une carte interactive ?",
    ],
    keywords: ["territoires", "provinces", "carte"],
  },
  traditions: {
    domain: "culture",
    relatedTopicIds: ["peoples", "languages", "heritage"],
    questions: [
      "Qui transmet ces pratiques et dans quels contextes ?",
      "Comment présenter une tradition avec l'accord de ses détenteurs ?",
    ],
    keywords: ["transmission", "pratiques"],
  },
  music: {
    domain: "culture",
    relatedTopicIds: ["traditions", "languages", "arts"],
    questions: [
      "Quelles formes d'expression relient musique, danse et mémoire ?",
      "Quels enregistrements pourront être présentés avec leur provenance ?",
    ],
    keywords: ["danse", "arts", "rythmes"],
  },
  gastronomy: {
    domain: "culture",
    relatedTopicIds: ["traditions", "geography", "peoples"],
    questions: [
      "Comment les savoir-faire culinaires se transmettent-ils ?",
      "Quels récits peuvent accompagner les pratiques documentées ?",
    ],
    keywords: ["cuisine", "saveurs"],
  },
  heritage: {
    domain: "heritage",
    relatedTopicIds: ["history", "arts", "traditions"],
    questions: [
      "De quelle source provient chaque objet ou témoignage ?",
      "Comment relier patrimoine matériel et mémoire vivante ?",
    ],
    keywords: ["objets", "archives", "musée"],
  },
  cultures: {
    domain: "culture",
    relatedTopicIds: ["peoples", "traditions", "arts"],
    questions: [
      "Comment présenter la diversité culturelle sans la réduire à une seule image ?",
      "Quels récits peuvent être transmis par les communautés ?",
    ],
    keywords: ["identité", "communautés"],
  },
  arts: {
    domain: "heritage",
    relatedTopicIds: ["heritage", "music", "traditions"],
    questions: [
      "Quels artistes et œuvres seront documentés ?",
      "Quelles références accompagneront leur présentation ?",
    ],
    keywords: ["création", "œuvres"],
  },
  nature: {
    domain: "nature",
    relatedTopicIds: ["geography", "heritage", "peoples"],
    questions: [
      "Quels écosystèmes et espèces seront documentés ?",
      "Comment relier patrimoine naturel et savoirs locaux ?",
    ],
    keywords: ["biodiversité", "forêts", "vivant"],
  },
};

// La Navbar demeure la source de vérité des entrées et libellés Explorer.
export const explorerTopics: ExplorerTopic[] =
  explorerMenu.megaMenu?.columns.flatMap((column) =>
    column.sections.flatMap((section) =>
      section.items.map((item) => ({
        id: item.id,
        slug: item.href.split("/").pop() ?? item.id,
        title: item.title,
        description: item.description ?? "",
        group: section.title,
        source: navigationSource,
        ...editorial[item.id],
      })),
    ),
  ) ?? [];

export const topicById = new Map(
  explorerTopics.map((topic) => [topic.id, topic]),
);
export const topicBySlug = new Map(
  explorerTopics.map((topic) => [topic.slug, topic]),
);
