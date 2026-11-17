import { navbarConfig } from "../navbar.config";
import { NavigationItem } from "./NavigationItem";

interface NavigationProps {
  className?: string;
}

export function Navigation({
  className,
}: NavigationProps) {
  const desktopNavigation = navbarConfig.navigation.filter(
    (item) => item.id !== "communities",
  );

  return (
    <nav
      className={className}
      aria-label="Navigation principale"
    >
      <ul className="flex h-full items-center gap-1">
        {desktopNavigation.map((item) => (
          <NavigationItem key={item.id} item={item} />
        ))}
      </ul>
    </nav>
  );
}
