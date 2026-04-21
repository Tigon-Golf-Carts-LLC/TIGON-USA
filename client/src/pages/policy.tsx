import { useEffect } from "react";
import { useParams, Link } from "wouter";
import { ChevronRight, FileText } from "lucide-react";
import { getPolicyBySlug, POLICY_GROUPS } from "@/data/policies";
import NotFound from "@/pages/not-found";

export default function PolicyPage() {
  const params = useParams<{ slug: string }>();
  const policy = getPolicyBySlug(params.slug ?? "");

  useEffect(() => {
    if (!policy) return;
    document.title = `${policy.title} | TIGON USA`;
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.content = `TIGON USA ${policy.title} — Last updated ${policy.lastUpdated}.`;
  }, [policy]);

  if (!policy) return <NotFound />;

  return (
    <div className="min-h-screen">

      {/* ── HERO ── */}
      <section className="bg-muted/40 border-b py-12">
        <div className="mx-auto max-w-5xl px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">{policy.title}</span>
          </div>
          <div className="flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mt-1">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-xs text-primary font-semibold tracking-widest uppercase mb-1">
                {policy.category}
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{policy.title}</h1>
              <p className="text-sm text-muted-foreground mt-2">Last updated: {policy.lastUpdated}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTENT ── */}
      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid lg:grid-cols-[1fr_280px] gap-12 items-start">

            {/* Main content */}
            <div>
              <p className="text-base text-muted-foreground leading-relaxed mb-10 text-lg">
                {policy.intro}
              </p>
              <div className="space-y-8">
                {policy.sections.map((section, i) => (
                  <div key={i} className="border-l-4 border-primary/30 pl-6">
                    <h2 className="text-lg font-bold mb-2">{section.heading}</h2>
                    <p className="text-muted-foreground leading-relaxed">{section.body}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-5 rounded-xl bg-muted/50 border text-sm text-muted-foreground">
                <p>
                  Questions about this policy? Contact TIGON USA at{" "}
                  <a href="tel:18448446638" className="text-primary hover:underline font-medium">
                    1-844-844-6638
                  </a>{" "}
                  or visit any of our{" "}
                  <Link href="/location" className="text-primary hover:underline font-medium">
                    dealership locations
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* Sidebar — other policies */}
            <aside className="sticky top-6">
              <div className="rounded-xl border bg-card p-5 space-y-6">
                <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-widest">
                  All Policies
                </h3>
                {POLICY_GROUPS.map((group) => (
                  <div key={group.label}>
                    <p className="text-xs font-bold text-muted-foreground mb-2 uppercase tracking-wider">
                      {group.label}
                    </p>
                    <ul className="space-y-1">
                      {group.policies.map((p) => (
                        <li key={p.slug}>
                          <Link
                            href={`/policy/${p.slug}`}
                            className={`block text-sm py-1 px-2 rounded-md transition-colors ${
                              p.slug === policy.slug
                                ? "bg-primary/10 text-primary font-semibold"
                                : "text-muted-foreground hover:text-foreground hover:bg-muted"
                            }`}
                            data-testid={`link-policy-sidebar-${p.slug}`}
                          >
                            {p.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </aside>

          </div>
        </div>
      </section>

    </div>
  );
}
