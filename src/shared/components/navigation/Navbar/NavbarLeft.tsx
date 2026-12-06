import { Logo } from "./Logo";

export function NavbarLeft() {
  return (
    <div
      className="
        flex
        items-center
        gap-8
        shrink-0
      "
    >
      <Logo />
    </div>
  );
}