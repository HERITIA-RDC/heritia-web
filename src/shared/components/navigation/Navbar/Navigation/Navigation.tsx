// @ts-ignore: allow importing config without type declarations
import { navbarConfig } from "../navbar.config";
import { NavigationItem } from "./NavigationItem";

interface NavigationProps {
  className?: string;
}

export function Navigation({
  className,
}: NavigationProps) {
  return (
    <nav
      className={className}
      aria-label="Main Navigation"
    >
      <ul className="flex h-full items-center">
        {navbarConfig.navigation.map((item) => (
          <li
            key={item.id}
            className="relative flex h-full items-center"
          >
            <NavigationItem item={item} />
          </li>
        ))}
      </ul>
    </nav>
  );
}