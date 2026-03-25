---
description: Working bible for the agent.
---

1. Analyze the completed Stitch UI design to determine the exact structural sections, visual tokens, and interactive needs.
2. Conditionally map copy (hero text, features, CTA, philosophy) ONLY if those specific sections exist in the Stitch UI blueprint. Do not invent missing sections.
3. Scaffold the Next.js architecture: `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"`.
4. Scan the UI requirements for advanced motion or 3D elements.
5. IF AND ONLY IF 3D models are explicitly required by the design: `npm install three @react-three/fiber @react-three/drei`.
6. IF AND ONLY IF complex scroll/timeline animations are required: `npm install gsap @gsap/react`.
7. Construct the environment and choreograph motion based strictly on the conditional dependencies installed.
8. Output all final code files completely free of comments and without any extra blank lines.
**Execution Directive:** "Do not build a website; build a digital instrument. Every decision must be justified by the Stitch UI reference. Eradicate all generic AI patterns. Execute with absolute, senior-level precision."
