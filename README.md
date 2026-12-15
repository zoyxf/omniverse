# OMNIVERSE — Phase 1 starter

Run `npm install`, `npm test`, `npm run dev`. Build with `npm run build` and serve with `npm run preview`. Requires Node 22. Push repository contents to main and select GitHub Actions in Settings > Pages to deploy.

Implemented: Three.js WebGL solar system, 14 seed bodies, illustrative Keplerian motion, search, inspector, orbit camera, date and playback controls, fullscreen. Planet sizes exaggerated; orbital phases arbitrary and inclinations omitted. No actual surface textures, catalog ingestion, Earth geography, location access, microscopic or galactic scenes. Not a validated ephemeris. Rounded seed values are educational approximations; consult https://nssdc.gsfc.nasa.gov/planetary/factsheet/ and https://ssd.jpl.nasa.gov/ for authoritative data. Procedural stars are decorative, not catalog entries.

Architecture deviation: vanilla JavaScript and Three.js with Vite, rather than React/TypeScript/WebGPU. Dependency installation failed in the authoring environment due to DNS restrictions, so browser rendering and production build remain unverified. Node unit tests and syntax checks are the only local validation. No lockfile generated. This is a starter, not a complete Phase 1 or production-ready release.

Next: validated ephemerides, coordinate frames, real Earth terrain, catalog manifests and ingestion, then cosmic and microscopic engines. Preserve provenance and uncertainty per record. Full original requirements are included under specs/.
