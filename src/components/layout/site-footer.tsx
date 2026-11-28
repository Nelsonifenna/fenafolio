import Link from "next/link";
import { cacheLife } from "next/cache";
import { closingMessage, navigation, site } from "@/data/site";
import { SocialLinks } from "@/components/social-links";

/**
 * Current year for the copyright line. Cached (Cache Components requires
 * explicit handling of `new Date()`) and refreshed daily, so the year
 * rolls over without a redeploy.
 */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper-deep">
      <div className="container-page py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-serif text-3xl leading-tight text-balance md:text-4xl">
              {closingMessage}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {site.role}
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="flex flex-col gap-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-underline text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="eyebrow mb-4">Elsewhere</p>
            <SocialLinks variant="inline" />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>
            © <CurrentYear /> {site.name}
          </p>
          <p>Designed and built by {site.shortName.split(" ")[0]}.</p>
        </div>
      </div>
    </footer>
  );
}
