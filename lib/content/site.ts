import type { NavItem, CallToAction } from "./types";

export const siteUrl = "https://www.terminalufo.com";

export const varginhaGameUrl = "https://game.terminalufo.com/";

export const siteNav: NavItem[] = [
  { label: "GAME", href: "/game" },
  { label: "VARGINHA", href: "/varginha" },
  { label: "FILES", href: "/files" },
  { label: "GAMES", href: "/games" },
  { label: "PRESS", href: "/press" }
];

export const launchCta: CallToAction = {
  label: "Play the Game",
  href: varginhaGameUrl
};
