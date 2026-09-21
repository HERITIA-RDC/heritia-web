import { Navigation } from "./Navigation";

export function NavbarCenter() {
  return (
    <div
      className="
        hidden
        flex-1
        justify-center

        2xl:flex
      "
    >
      <Navigation />
    </div>
  );
}
