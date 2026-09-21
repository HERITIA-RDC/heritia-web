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
          <NavigationItem key={item.id} item={item} />
        ))}
      </ul>
    </nav>
  );
}
