import { DefaultNavClient, NavHamburger, NavWrapper } from "@payloadcms/next/client";
import { Logout } from "@payloadcms/ui";
import { EntityType, groupNavItems, type EntityToGroup } from "@payloadcms/ui/shared";
import type { NavPreferences, PayloadRequest, ServerProps } from "payload";
import { PREFERENCE_KEYS } from "payload/shared";

const siteOrder = ["home-videos", "works", "about", "site-typography"];

export async function SiteNavigation({
  i18n,
  payload,
  permissions,
  req,
  visibleEntities,
}: ServerProps & { req?: PayloadRequest }) {
  if (!permissions || !visibleEntities) return null;

  const groups = groupNavItems([
    ...payload.config.collections
      .filter(({ slug }) => visibleEntities.collections.includes(slug))
      .map<EntityToGroup>((entity) => ({ entity, type: EntityType.collection })),
    ...payload.config.globals
      .filter(({ slug }) => visibleEntities.globals.includes(slug))
      .map<EntityToGroup>((entity) => ({ entity, type: EntityType.global })),
  ], permissions, i18n);

  const siteGroup = groups.find(({ label }) => label === "Site");
  if (siteGroup) {
    const rank = (slug: string) => {
      const index = siteOrder.indexOf(slug);
      return index === -1 ? siteOrder.length : index;
    };
    siteGroup.entities.sort((a, b) => rank(a.slug) - rank(b.slug));
  }

  let navPreferences: NavPreferences = { groups: {}, open: true };
  if (req?.user?.collection) {
    const { docs: [preference] } = await payload.find({
      collection: "payload-preferences",
      depth: 0,
      limit: 1,
      pagination: false,
      req,
      where: {
        key: { equals: PREFERENCE_KEYS.NAV },
        "user.relationTo": { equals: req.user.collection },
        "user.value": { equals: req.user.id },
      },
    });
    if (preference?.value) navPreferences = preference.value as NavPreferences;
  }

  return (
    <NavWrapper baseClass="nav">
      <nav className="nav__wrap">
        <DefaultNavClient groups={groups} navPreferences={navPreferences} />
        <div className="nav__controls"><Logout /></div>
      </nav>
      <div className="nav__header">
        <div className="nav__header-content"><NavHamburger baseClass="nav" /></div>
      </div>
    </NavWrapper>
  );
}
