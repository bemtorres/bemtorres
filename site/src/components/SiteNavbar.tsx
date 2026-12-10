import { useEffect, useState } from "react";
import {
  HeroUIProvider,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
  Link,
  Button,
} from "@heroui/react";
import { navLinks } from "../data/profile";

export default function SiteNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <HeroUIProvider>
      <Navbar maxWidth="lg" isBordered isMenuOpen={isMenuOpen} onMenuOpenChange={setIsMenuOpen}>
        <NavbarContent>
          <NavbarMenuToggle aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"} className="sm:hidden" />
          <NavbarBrand>
            <span className="text-xl" aria-hidden="true">☕</span>
            <p className="font-bold">bemtorres</p>
          </NavbarBrand>
        </NavbarContent>

        <NavbarContent className="hidden gap-4 sm:flex" justify="center">
          {navLinks.map((l) => (
            <NavbarItem key={l.href}>
              <Link color="foreground" href={l.href}>
                {l.label}
              </Link>
            </NavbarItem>
          ))}
        </NavbarContent>

        <NavbarContent justify="end">
          <NavbarItem>
            <Button
              isIconOnly
              variant="light"
              aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
              onPress={() => setDark((d) => !d)}
            >
              <span aria-hidden="true">{dark ? "☀️" : "🌙"}</span>
            </Button>
          </NavbarItem>
          <NavbarItem>
            <Button as="a" href="#contacto" color="primary" variant="shadow">
              Conversemos
            </Button>
          </NavbarItem>
        </NavbarContent>

        <NavbarMenu>
          {navLinks.map((l) => (
            <NavbarMenuItem key={l.href}>
              <Link
                color="foreground"
                className="w-full"
                href={l.href}
                size="lg"
                onClick={() => setIsMenuOpen(false)}
              >
                {l.label}
              </Link>
            </NavbarMenuItem>
          ))}
        </NavbarMenu>
      </Navbar>
    </HeroUIProvider>
  );
}
