# 匕首心（Daggerheart） 繁體中文化

Foundry VTT localization module for the Foundryborne 匕首心（Daggerheart） system.

This folder is source material for the build process. Do not install this folder directly unless it has been built with:

```powershell
npm run build
```

First localization milestone complete on 2026-05-19. The built module is usable for Foundry VTT after enabling `Babele`, `libWrapper`, and this localization module in the target world.

The built module contains:

- `module.json`
- `lang/zh-TW.json`
- `compendium/zh-TW/*.json`
- `scripts/babele-register.mjs`

The module is intended for local testing with 匕首心（Daggerheart） system version `2.3.2` on Foundry v14.363.

Compendium translation is loaded through Babele when Babele is active. Without Babele, the UI localization still works, but compendium entries remain in English.
