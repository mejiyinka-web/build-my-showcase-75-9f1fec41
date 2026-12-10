# Portfolio tooling

- This repository contains prebuilt static site assets; preserve them and use Node-only development and packaging scripts rather than assuming Vite source exists.
- Define preview and publishing commands in package.json; the platform-managed lovable.toml must not be edited.
- The development server binds to port 8080 and exits nonzero on startup failure so the platform supervisor can restart it; hosting serves production files, not this script.
- Keep `build` and `build:dev` scripts identical static copies; the platform runs `build:dev` for some builds.
- A minimal tsconfig.json covering scripts/ exists only so the platform typecheck step has a project to check.
