import { Guardian } from "./Guardian";
import { Notifications } from "./Notifications";
import { Passport } from "./Passport";
import { Search } from "./Search";
import {
  GetStartedButton,
  LoginButton,
} from "./VisitorActions";
import { UserMenu } from "./UserMenu";

export function NavbarRight() {
  return (
    <div
      className="
        flex
        items-center
        gap-3
        shrink-0
      "
    >
      <Search />

      <Guardian />

      <LoginButton />

      <GetStartedButton />

      <Notifications />

      <Passport />

      <UserMenu />
    </div>
  );
}