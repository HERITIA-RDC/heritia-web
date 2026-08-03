import { Navigation } from "./Navigation";

export function NavbarCenter() {
  return (
    <div
      className="
        hidden
        flex-1
        justify-center

        lg:flex
      "
    >
      <Navigation />
    </div>
  );
}