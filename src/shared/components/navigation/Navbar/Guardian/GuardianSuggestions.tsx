import {
  BookOpen,
  Crown,
  Map,
  Users,
} from "lucide-react";

import { GuardianSuggestion } from "./GuardianSuggestion";

export interface GuardianSuggestionData {
  id: string;
  title: string;
  description: string;
  prompt: string;
  icon: React.ElementType;
}

interface GuardianSuggestionsProps {
  onSelect?: (prompt: string) => void;
}

const suggestions: GuardianSuggestionData[] = [
  {
    id: "kingdoms",
    title: "Royaumes & Civilisations",
    description:
      "Découvre les royaumes qui ont façonné le Congo.",
    prompt:
      "Parle-moi des anciens royaumes du Congo.",
    icon: Crown,
  },

  {
    id: "history",
    title: "Histoire & Grandes périodes",
    description:
      "Traverse les grandes étapes de l'histoire congolaise.",
    prompt:
      "Quelles sont les grandes périodes de l'histoire du Congo ?",
    icon: BookOpen,
  },

  {
    id: "territories",
    title: "Territoires & Peuples",
    description:
      "Explore les peuples, territoires et cultures de la RDC.",
    prompt:
      "Quels sont les principaux peuples et territoires de la RDC ?",
    icon: Map,
  },

  {
    id: "cultures",
    title: "Cultures & Patrimoine",
    description:
      "Découvre les traditions et patrimoines transmis à travers les générations.",
    prompt:
      "Quels sont les grands éléments du patrimoine culturel congolais ?",
    icon: Users,
  },
];

export function GuardianSuggestions({
  onSelect,
}: GuardianSuggestionsProps) {
  return (
    <div
      className="
        grid
        grid-cols-1

        gap-2

        sm:grid-cols-2
      "
    >
      {suggestions.map((suggestion) => (
        <GuardianSuggestion
          key={suggestion.id}
          suggestion={suggestion}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}