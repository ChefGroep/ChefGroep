# Profile maintenance

This public profile is a curated portfolio, not an infrastructure inventory or live health dashboard.

## Design source

The source is [Signaal DESIGN.md](https://github.com/GroepOnline/design-system/blob/2dd9394b183154f91f86dbe4c43260b1cfeaadff/DESIGN.md) and the [ChefGroep standard](https://github.com/GroepOnline/design-system/blob/2dd9394b183154f91f86dbe4c43260b1cfeaadff/CHEFGROEP-STANDARD.md). The three-plane mark is reproduced without changing its paths or fills from [identity-mark.svg](https://github.com/GroepOnline/design-system/blob/2dd9394b183154f91f86dbe4c43260b1cfeaadff/extensions/chefgroep/assets/identity-mark.svg). The neutral surfaces use the Signaal palette; the identity colors are limited to the mark. This is a public profile adaptation, not a new design-system skin or an authentication surface.

The SVGs use local font fallbacks because remote fonts inside GitHub image assets are not reliable. Keep the composition static, the two themes synchronized and the essential profile content in native Markdown. There are no remote image services or tracking pixels.

## Update checklist

- Include only repositories confirmed public and non-archived. Verify descriptions, links, and any license claims against the source repository.
- Never copy private repository names, internal hostnames, secrets, non-public roadmaps or operational metrics to this public profile.
- Prefer stable descriptions to version numbers or claims of deployment status.
- Keep the featured catalog concise. Link to the organization for everything else.
- Run `python3 scripts/check_profile.py`. Preview the README on GitHub in light and dark mode, desktop and narrow/mobile widths.
- Change both banner variants together. Do not add remote fonts, SVG scripting, external references or animation.

## Rollback

Revert the profile change commit using a normal pull request. The profile does not deploy a service and does not change repository permissions or settings.
