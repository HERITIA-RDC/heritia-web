import type { SourceReference } from "@/features/explorer/types/explorer.types";

// Les bornes peuvent être approximatives et plusieurs périodes peuvent se recouvrir.
export interface DateRange {
  start?: string;
  end?: string;
  precision: "exacte" | "approximative" | "à documenter";
}

export interface HistoricalPeriod {
  id: string;
  slug: string;
  title: string;
  description: string;
  question: string;
  dates: DateRange;
  relatedExplorerTopicIds: string[];
  source: SourceReference;
}

export interface HistoricalEvent {
  id: string;
  title: string;
  dates: DateRange;
  periodIds: string[];
  relatedEntityIds: string[];
  source: SourceReference;
}

export interface HistoricalTransition {
  id: string;
  fromPeriodIds: string[];
  toPeriodIds: string[];
  eventIds: string[];
  source: SourceReference;
}

export interface ChronologyReference {
  id: string;
  slug: string;
  title: string;
  description: string;
  source: SourceReference;
}

export interface ChronologyDataset {
  periods: HistoricalPeriod[];
  references: ChronologyReference[];
  events: HistoricalEvent[];
  transitions: HistoricalTransition[];
}

export type TimelineEntry =
  | { kind: "period"; period: HistoricalPeriod }
  | { kind: "event"; event: HistoricalEvent }
  | { kind: "transition"; transition: HistoricalTransition };

export interface GuardianChronologyContext {
  kind: "chronology";
  topicTitle: string;
  periodId?: string;
  eventId?: string;
  relatedEntityIds: string[];
  source: SourceReference;
  content?: { id: string; title: string; text: string };
}
