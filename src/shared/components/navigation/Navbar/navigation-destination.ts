// L'URL du dashboard est la source de vérité des contextes Explorer et Chronologie.
// Les états sélectionnés sont des segments de route, jamais une copie locale Navbar.
export function isNavigationDestinationActive(
  currentPath: string,
  destination: string,
) {
  const normalized = (value: string) => value.replace(/\/+$/, "") || "/";

  return normalized(currentPath) === normalized(destination.split("?")[0]);
}
