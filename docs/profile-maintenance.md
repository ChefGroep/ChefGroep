# Profile maintenance

## One source, generated outputs

Edit `catalog/projects.json` for project metadata and `scripts/build-profile.mjs` for the presentation. Run:

```sh
node scripts/build-profile.mjs
node scripts/build-profile.mjs --check
python3 scripts/check_profile.py
```

Commit the catalog, generator and generated files together. CI rejects stale generated output. The assets are static, local SVGs with light/dark versions, no remote fonts, no scripts, no trackers and no external rendering service. Project covers are conceptual diagrams; they do not display live state. The native Markdown remains the source of accessible project navigation.

## Design provenance

The design follows [Signaal](https://github.com/GroepOnline/design-system/blob/2dd9394b183154f91f86dbe4c43260b1cfeaadff/DESIGN.md) and the [ChefGroep standard](https://github.com/GroepOnline/design-system/blob/2dd9394b183154f91f86dbe4c43260b1cfeaadff/CHEFGROEP-STANDARD.md). The three-plane mark preserves the exact paths and fills of [identity-mark.svg](https://github.com/GroepOnline/design-system/blob/2dd9394b183154f91f86dbe4c43260b1cfeaadff/extensions/chefgroep/assets/identity-mark.svg). The neutral palette and one functional accent are adapted for static GitHub assets. Font stacks deliberately fall back to installed system fonts. This is a profile-specific composition, not a new global design-system skin.

## Publication checklist

- Verify every included repository is public and non-archived via GitHub. Check descriptions and install commands against its own README; do not infer licensing, availability or compatibility.
- Keep private repositories, internal endpoints, credentials and non-public roadmap items out of all generated files.
- Verify native links, both themes, narrow and desktop rendering and meaningful alternative text.
- Check real GitHub Actions on the exact PR head. Review the rendered GitHub README; passing structural checks are not visual acceptance.
- Use normal PRs; no settings or permissions changes are necessary. Roll back with a revert PR.
