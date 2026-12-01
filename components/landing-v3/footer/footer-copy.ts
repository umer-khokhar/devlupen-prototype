import { ABOUT_HREF, MODULES_HREF } from "../shared/landing-copy";

export const FOOTER_COPY = {
  description: "Programming foundations. Independent thinking. Better judgment with AI.",
  copyright: "© 2026 Devlupen.",
  // DRAFT COPY: label for the footer navigation.
  navigation: "Explore",
  links: [
    { label: "Learning Path", href: MODULES_HREF },
    { label: "About", href: ABOUT_HREF },
  ],
} as const;
