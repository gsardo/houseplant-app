"use client";
import "./nav.css";
import { useState } from "react";
import Link from "next/link";
import { logoutAction } from "@/app/actions";

const publicNavItems = [
  { href: "/", label: "Gallery"},
  { href: "/plant-matcher", label: "Plant Matcher" },
  { href: "/plant-care", label: "Plant Care" },
  { href: "/articles", label: "Articles" },
  { href: "/about", label: "About"},
];



export function Nav({ isSignedIn = false }: { isSignedIn?: boolean }) {
  const navItems = isSignedIn
    ? [...publicNavItems.slice(0, -1), { href: "/my-plants", label: "My Plants" }, publicNavItems[publicNavItems.length - 1]]
    : publicNavItems;
  const [isNavVisible, setIsNavVisible] = useState(false);

  return (
    <header id="primary-header">
      <img id="logo" src="/logo.png" alt="HousePlant"/>

      <button id="nav-toggle"
      aria-controls="primary-navigation" aria-expanded={isNavVisible}
      onClick={() => setIsNavVisible((visible) => !visible)}>
        <img src="/burger-menu.svg" alt="Menu"/>
      </button>

      <nav>
        <ul id="primary-navigation" data-visible={isNavVisible}>
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            {isSignedIn ? (
              <form action={logoutAction}>
                <button type="submit">Sign out</button>
              </form>
            ) : (
              <Link href="/login">Sign in</Link>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
}
