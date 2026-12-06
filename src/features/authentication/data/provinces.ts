export interface ProvinceOption { id: string; name: string; }

export const RDC_PROVINCES: ProvinceOption[] = [
  ["bas-uele", "Bas-Uélé"], ["equateur", "Équateur"], ["haut-katanga", "Haut-Katanga"], ["haut-lomami", "Haut-Lomami"],
  ["haut-uele", "Haut-Uélé"], ["ituri", "Ituri"], ["kasai", "Kasaï"], ["kasai-central", "Kasaï-Central"],
  ["kasai-oriental", "Kasaï-Oriental"], ["kinshasa", "Kinshasa"], ["kongo-central", "Kongo-Central"], ["kwango", "Kwango"],
  ["kwilu", "Kwilu"], ["lomami", "Lomami"], ["lualaba", "Lualaba"], ["mai-ndombe", "Mai-Ndombe"],
  ["maniema", "Maniema"], ["mongala", "Mongala"], ["nord-kivu", "Nord-Kivu"], ["nord-ubangi", "Nord-Ubangi"],
  ["sankuru", "Sankuru"], ["sud-kivu", "Sud-Kivu"], ["sud-ubangi", "Sud-Ubangi"], ["tanganyika", "Tanganyika"],
  ["tshopo", "Tshopo"], ["tshuapa", "Tshuapa"],
].map(([id, name]) => ({ id, name }));
