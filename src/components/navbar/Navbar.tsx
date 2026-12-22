import { MainNavbar } from "./MainNavbar";
import { TopNavbar } from "./TopNavbar";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      <TopNavbar />
      <MainNavbar />
    </header>
  );
}
