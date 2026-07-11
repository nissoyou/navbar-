/**
 * Navbar.tsx — Top-level navigation (Server Component)
 *
 * Composes smaller pieces (Logo, DesktopNav, MobileNav) and passes them
 * into NavbarShell as children. NavbarShell is the only part that needs
 * client-side JavaScript (for scroll detection).
 *
 * Link data comes from navigation.config.ts — edit that file to change menu items.
 */
import DesktopNav from "./DesktopNav";
import Logo from "./Logo";
import MobileNav from "./MobileNav";
import NavbarShell from "./NavbarShell";
import { NAV_LINKS } from "./navigation.config";

export default function Navbar() {
  return (
    <NavbarShell>
      <Logo />
      <DesktopNav links={NAV_LINKS} />
      <MobileNav links={NAV_LINKS} />
    </NavbarShell>
  );
}
