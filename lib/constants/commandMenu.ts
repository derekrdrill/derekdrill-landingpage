export const commandMenuCopy = {
  triggerLabel: "Open command menu",
  dialogLabel: "Command menu",
  placeholder: "Jump to a section, project, or action…",
  empty: "Nothing matches that. Try “work” or “email”.",
  copied: "Email copied to clipboard",
  copyFailed: "Couldn't copy. The email is in the Contact section.",
  footerHint: "↑↓ to navigate · ↵ to select · esc to close",
  groups: {
    sections: "Sections",
    caseStudies: "Case studies",
    liveSites: "Live sites",
    docs: "Docs",
    actions: "Actions",
  },
  labels: {
    toggleTheme: "Toggle light / dark theme",
    copyEmail: "Copy email address",
    resume: "Open résumé",
    github: "Open GitHub",
    linkedin: "Open LinkedIn",
    home: "Home",
  },
} as const;
