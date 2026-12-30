import { Logo } from "@/components/logo";
import { appName, appDescription } from "@/lib/site-config";
import Link from "next/link";

const columns = [
  {
    title: "Links",
    links: [
      { name: "Contact", href: "/contact" },
      { name: "Privacy Policy", href: "/policies/privacy" },
      { name: "Terms of Service", href: "/policies/terms" },
    ],
  },
];

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-cream">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-0">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.4fr_1fr]">
          {/* brand block */}
          <div className="col-span-2 md:col-span-1 flex flex-col">
            <Logo />
            <p className="mt-4 max-w-xs font-body text-[14px] leading-relaxed text-muted-foreground">
              {appDescription}
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              {/* {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-sand text-ink transition-colors hover:bg-primary hover:text-cream"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))} */}
            </div>
            <p className="font-body text-[13px] text-muted-foreground mt-auto">
              © {appName}.
            </p>
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <h4 className="font-body text-[12px] uppercase tracking-eyebrow text-muted-foreground">
                {c.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l.name}>
                    <Link
                      href={l.href}
                      className="font-body text-[14px] text-ink/80 transition-colors hover:text-primary"
                    >
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};
