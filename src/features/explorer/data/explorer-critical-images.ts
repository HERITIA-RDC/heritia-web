import people from "@/assets/images/people.jpg";
import history from "@/assets/images/lumumbaP.jpg";
import peoples from "@/assets/images/peuple, traditions et arts/peuple.jpg";
import geography from "@/assets/images/geographie.jpg";
import traditions from "@/assets/images/peuple, traditions et arts/hair.jpg";
import music from "@/assets/images/Papa wemba.jpg";
import culture from "@/assets/images/culture.jpg";
import heritage from "@/assets/images/kori.jpg";
import arts from "@/assets/images/peuple, traditions et arts/art.jpg";
import nature from "@/assets/images/bio2.jpg";

const topicImages: Record<string, string> = {
  history,
  "colonial-era-independence": history,
  peoples,
  geography,
  traditions,
  music,
  gastronomy: culture,
  cultures: culture,
  heritage,
  arts,
  nature,
};

export function explorerCriticalImages(topicId?: string): string[] {
  if (!topicId) return [people];
  return topicImages[topicId] ? [topicImages[topicId]] : [];
}
