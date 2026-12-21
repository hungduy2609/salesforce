type ElementConfig = {
  styles?: string;
  render?: (element: HTMLElement) => string;
};

const features = [
  ["Lead scoring", "Prioritize buyers with behavioral intent, fit signals, and deal velocity."],
  ["Account maps", "See stakeholders, open risks, and next steps from a single revenue map."],
  ["Forecast lanes", "Model commit, best case, and expansion revenue without spreadsheet drift."],
  ["Activity capture", "Log emails, calls, notes, and meetings into a unified customer timeline."],
  ["Smart routing", "Assign inbound demand by territory, segment, capacity, and product interest."],
  ["Revenue alerts", "Surface slipping deals, silent accounts, and stalled approvals automatically."],
  ["Pipeline hygiene", "Detect missing contacts, aging stages, and stale close dates before review."],
  ["Playbook prompts", "Guide reps with stage-specific talk tracks, tasks, and coaching moments."],
  ["Territory views", "Give regional teams focused dashboards that match their quota motion."],
  ["Board reports", "Create executive-ready revenue narratives with live CRM data."],
  ["Partner tracking", "Coordinate co-sell motions, referrals, and sourced pipeline in one view."],
  ["Customer health", "Blend support, usage, renewal, and sentiment signals for every account."],
  ["Approvals", "Route discounts, legal reviews, and custom terms with full audit history."],
  ["Data quality", "Normalize duplicate records and enrich firmographics as teams sell."],
  ["Mobile briefs", "Prepare field reps with concise account context before every visit."],
  ["Revenue goals", "Track quota attainment, coverage, and pacing from rep to region."],
  ["Campaign sync", "Connect demand programs to sourced meetings, pipeline, and bookings."],
  ["Secure sharing", "Control field visibility and collaboration by role, team, and region."]
];

const logos = ["Northstar", "Lattice Bay", "HelioWorks", "Cobalt", "Summit", "Bluegrain", "Vectorly", "OrbitOps", "Juniper", "Fieldstone", "Canopy", "Brightline"];
const columns = ["New", "Qualified", "Proposal", "Negotiation", "Commit"];
const deals = Array.from({ length: 20 }, (_, index) => ({
  name: ["Acme expansion", "NOVA rollout", "Canopy renewal", "Helio pilot", "Summit cross-sell"][index % 5],
  value: `$${(24 + index * 7).toFixed(0)}k`,
  owner: ["AL", "MK", "DN", "JR", "SP"][index % 5]
}));
const metrics = ["Pipeline", "Win rate", "Cycle time", "ARR", "Expansion", "Meetings", "Coverage", "Forecast", "Renewals", "Velocity", "Tasks", "Health"];
const activities = ["New executive sponsor added", "Proposal approved", "Risk note resolved", "Discovery call booked", "Renewal quote sent", "Legal review completed", "Champion replied", "Demo feedback captured", "Forecast updated", "Contract redlined", "Next step confirmed", "Partner intro logged", "Budget owner mapped", "Security review passed", "Close plan shared"];
const pricing = [["Launch", "$49", "For focused sales teams"], ["Scale", "$89", "For growing revenue orgs"], ["Enterprise", "Custom", "For complex global teams"]];
const faqs = ["Can we import existing CRM data?", "Does it support role permissions?", "Can reps use it on mobile?", "How do approvals work?", "Can we customize stages?", "Is reporting real time?", "How is data protected?", "Can we connect email?"];
const footerColumns = ["Product", "Teams", "Resources", "Company"];
const footerLinks = ["Pipeline", "Forecasting", "Automation", "Analytics", "Sales", "Success", "RevOps", "Leadership", "Guides", "Templates", "Security", "API", "About", "Careers", "Partners", "Contact"];
const navItems = ["Products", "Industries", "Customers", "Learning", "Support", "Company", "More"];
const megaMenuItems = ["CRM", "Net Zero", "Small Business", "Data", "Platform", "Customer Success", "Partners and AgentExchange", "Pricing", "Product Support"];
const megaPanels: Record<string, { title: string; copy: string; link: string; links: string[] }> = {
  Products: { title: "Customer Success", copy: "Reach your goals with our customer success experts.", link: "See all services", links: ["Success Plans", "Professional Services", "Plans & Services Pricing"] },
  Industries: { title: "Industry Clouds", copy: "Connect sales, service, data, and AI around the workflows your industry already uses.", link: "Explore industries", links: ["Financial Services", "Healthcare", "Manufacturing"] },
  Customers: { title: "Customer Stories", copy: "See how growing companies build trusted customer relationships on one CRM platform.", link: "Read stories", links: ["Small Business", "Enterprise", "Nonprofit"] },
  Learning: { title: "Learning", copy: "Build CRM skills with guided content, implementation paths, and team enablement resources.", link: "Start learning", links: ["Trail guides", "Admin basics", "Developer resources"] },
  Support: { title: "Support", copy: "Get expert help, product guidance, and service plans for every stage of your CRM journey.", link: "See support options", links: ["Help center", "Contact support", "Success plans"] },
  Company: { title: "Company", copy: "Learn about the people, partners, and trust practices behind the CRM experience.", link: "About us", links: ["Careers", "Partners", "Trust"] },
  More: { title: "More", copy: "Find pricing, product resources, events, and ways to connect with CRM experts.", link: "Explore more", links: ["Events", "Pricing", "Contact us"] }
};
const megaListPanels: Record<string, { title: string; copy: string; link: string; links: string[] }> = {
  CRM: { title: "CRM", copy: "Bring sales, service, marketing, commerce, and data together around a single customer view.", link: "Explore CRM", links: ["Sales CRM", "Service CRM", "Marketing CRM"] },
  "Net Zero": { title: "Net Zero", copy: "Track supplier impact, carbon accounting, and sustainability programs with trusted data workflows.", link: "Explore Net Zero", links: ["Carbon accounting", "Supplier engagement", "ESG reporting"] },
  "Small Business": { title: "Small Business", copy: "Start fast with simple CRM tools for pipeline, contacts, tasks, and customer follow-up.", link: "See small business solutions", links: ["Starter suite", "Growth tools", "Customer support"] },
  Data: { title: "Data", copy: "Unify customer data, activate segments, and make every workflow smarter with real-time context.", link: "Explore data products", links: ["Data Cloud", "Identity resolution", "Analytics"] },
  Platform: { title: "Platform", copy: "Build apps, automate processes, and customize CRM experiences for every team.", link: "Explore the platform", links: ["App builder", "Automation", "Security"] },
  "Customer Success": { title: "Customer Success", copy: "Reach your goals with our customer success experts.", link: "See all services", links: ["Success Plans", "Professional Services", "Plans & Services Pricing"] },
  "Partners and AgentExchange": { title: "Partners and AgentExchange", copy: "Extend your CRM with trusted partners, agent skills, and ready-made industry expertise.", link: "Find partners", links: ["Consulting partners", "AgentExchange", "App marketplace"] },
  Pricing: { title: "Pricing", copy: "Compare editions, add-ons, and service plans for teams at every stage of growth.", link: "View pricing", links: ["Sales pricing", "Service pricing", "Platform pricing"] },
  "Product Support": { title: "Product Support", copy: "Get help with setup, troubleshooting, releases, and best practices from CRM experts.", link: "Visit support", links: ["Help center", "Release notes", "Contact support"] }
};
const megaDecoyLinks = Array.from({ length: 96 }, (_, index) => `Product reference ${index + 1}`);
const MEGA_PHASE_DELAYS_MS = [220, 700, 1400] as const;
const MEGA_MUTATION_NOISE_MS = 3200;
const MEGA_MUTATION_INTERVAL_MS = 110;
const enterpriseNoiseGroups = ["workspace", "header", "utility", "navigation", "content", "analytics", "accessibility", "permissions", "telemetry", "cache", "runtime", "viewport"];
const ENTERPRISE_NOISE_ITEMS_PER_GROUP = 18;

type MegaLayoutMode = "wide" | "compact";

type MegaPanelModel = {
  title: string;
  copy: string;
  ctaLabel: string;
  ctaHref: string;
  eyebrow: string;
  featuredLinks: Array<{ label: string; summary: string; href: string }>;
  referenceLinks: Array<{ label: string; summary: string; href: string }>;
  badges: string[];
};

const baseStyles = `
  :host{display:block;box-sizing:border-box;color:var(--text,#172033);font-family:var(--font-body,Candara,"Segoe UI",Verdana,sans-serif);--canvas:#f4fcff;--canvas-deep:#dce7f3;--card:rgba(255,255,255,.92);--card-solid:#ffffff;--line:#cbd7e5;--line-strong:#aebdd0;--text:#172033;--muted:#637083;--primary:#0176d3;--primary-deep:#075fab;--primary-soft:#dbefff;--success:#2e844a;--shadow:0 20px 60px rgba(30,51,84,.14);--small-shadow:0 8px 22px rgba(30,51,84,.1);--radius:14px;--font-body:Candara,"Segoe UI",Verdana,sans-serif;--font-display:Georgia,"Times New Roman",serif}
  :host *, :host *::before, :host *::after{box-sizing:border-box}
  a{color:inherit;text-decoration:none}
`;

function defineOnce(name: string, ctor: CustomElementConstructor) {
  if (!customElements.get(name)) customElements.define(name, ctor);
}

function createElementClass(config: ElementConfig = {}) {
  return class extends HTMLElement {
    connectedCallback() {
      if (!this.shadowRoot) this.attachShadow({ mode: "open" });
      this.render();
    }

    render() {
      if (!this.shadowRoot) return;
      this.shadowRoot.innerHTML = `<style>${baseStyles}${config.styles ?? ""}</style>${config.render?.(this) ?? "<slot></slot>"}`;
    }
  };
}

function createShadowNestElement(level: number, childTag: string) {
  return createElementClass({
    styles: `
      :host{display:contents}
      .shadow-hop{display:contents}
    `,
    render: () => `<div class="shadow-hop" data-shadow-level="${level}"><${childTag}><slot></slot></${childTag}></div>`
  });
}

function createMiddlewareElement(kind: string) {
  return createElementClass({
    styles: `
      :host{display:contents}
      .middleware{display:contents}
    `,
    render: (el) => `<span class="middleware" data-runtime-kind="${kind}" data-runtime-state="${el.getAttribute("data-runtime-state") ?? "stable"}"><slot></slot></span>`
  });
}

function deriveMegaPanelModel(panel: { title: string; copy: string; link: string; links: string[] }): MegaPanelModel {
  const slug = panel.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "crm";
  const featuredLinks = panel.links.map((label, index) => ({
    label,
    summary: ["Overview and setup guidance", "Implementation details and rollout steps", "Operational follow-up and support notes"][index] ?? "Related CRM guidance",
    href: "#products"
  }));

  const referenceLinks = megaDecoyLinks.slice(0, 48).map((label, index) => ({
    label: `${panel.title} ${label}`,
    summary: ["Reference architecture", "Configuration pattern", "Deployment checklist"][index % 3],
    href: `#${slug}`
  }));

  return {
    title: panel.title,
    copy: panel.copy,
    ctaLabel: panel.link,
    ctaHref: `#${slug}`,
    eyebrow: `${panel.title} workspace`,
    featuredLinks,
    referenceLinks,
    badges: ["Guided setup", "Role aware", "Realtime sync"]
  };
}

function renderMegaPanel(panel: { title: string; copy: string; link: string; links: string[] }, phase: number, layoutMode: MegaLayoutMode, surfaceHeight: number) {
  const model = deriveMegaPanelModel(panel);
  return `<crm-mega-panel-shell data-testid="mega-panel-shell" title="${model.title}" copy="${model.copy}" eyebrow="${model.eyebrow}" cta-label="${model.ctaLabel}" cta-href="${model.ctaHref}" featured-links="${model.featuredLinks.map((link) => `${link.label}~~${link.summary}~~${link.href}`).join("||")}" reference-links="${model.referenceLinks.map((link) => `${link.label}~~${link.summary}~~${link.href}`).join("||")}" badges="${model.badges.join("||")}" phase="${phase}" layout-mode="${layoutMode}" surface-height="${surfaceHeight}"></crm-mega-panel-shell>`;
}

function renderMegaContent(activeMenu: string, activeMegaItem: string, phase: number, layoutMode: MegaLayoutMode, surfaceHeight: number) {
  if (activeMenu !== "Products") {
    return renderMegaPanel(megaPanels[activeMenu] ?? megaPanels.Products, phase, layoutMode, surfaceHeight);
  }

  const panel = megaListPanels[activeMegaItem] ?? megaPanels.Products;
  return `<div class="mega-list" role="menu" aria-label="Products categories">${megaMenuItems.map((item) => `<crm-mega-list-item data-mega-item="${item}" label="${item}" active="${item === activeMegaItem ? "true" : "false"}"></crm-mega-list-item>`).join("")}</div>${renderMegaPanel(panel, phase, layoutMode, surfaceHeight)}`;
}

class CrmTopNavElement extends HTMLElement {
  private activeMenu = "Products";
  private activeMegaItem = "Customer Success";
  private isMenuOpen = false;
  private megaRenderPhase = 0;
  private megaPhaseTimers: number[] = [];
  private megaMutationTimer: number | null = null;
  private megaMutationCycle = 0;
  private megaMeasureFrame: number | null = null;
  private megaLayoutMode: MegaLayoutMode = "wide";
  private megaSurfaceHeight = 34;

  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this.render();
  }

  render() {
    if (!this.shadowRoot) return;

    this.shadowRoot.innerHTML = `<style>${baseStyles}${topNavStyles}</style><nav><crm-logo></crm-logo><crm-nav-menu>${navItems.map((label) => `<crm-nav-item label="${label}" active="${label === this.activeMenu ? "true" : "false"}" expanded="${label === "Products" && this.isMenuOpen ? "true" : "false"}"></crm-nav-item>`).join("")}</crm-nav-menu><div class="actions"><a class="search" href="#platform" aria-label="Search"><span class="icon">⌕</span><span>Ask Agentforce any...</span></a><a class="contact" href="#footer">Contact Us</a><a class="globe" href="#" aria-label="Language">◎</a><crm-shadow-hop-1 data-testid="topnav-login-shadow-chain"><crm-button data-testid="home-login-button" href="/login" label="Login" variant="plain"></crm-button></crm-shadow-hop-1><crm-button href="/login" label="Get started" variant="green"></crm-button></div><div id="products-mega-panel" class="mega ${this.isMenuOpen ? "open" : ""}" aria-label="Navigation menu" aria-hidden="${this.isMenuOpen ? "false" : "true"}">${renderMegaContent(this.activeMenu, this.activeMegaItem, this.megaRenderPhase, this.megaLayoutMode, this.megaSurfaceHeight)}</div></nav>`;
    this.bindEvents();
    this.queueMegaLayoutMeasurement();
  }

  private bindEvents() {
    this.shadowRoot?.querySelectorAll("crm-nav-item").forEach((item) => {
      item.addEventListener("click", (event) => {
        event.preventDefault();
        const nextMenu = (item.getAttribute("label") ?? "Products") as keyof typeof megaPanels;
        if (this.isMenuOpen && this.activeMenu === nextMenu) {
          this.isMenuOpen = false;
          this.clearMegaRenderLifecycle();
          this.render();
          return;
        }

        this.activeMenu = nextMenu;
        this.activeMegaItem = this.activeMenu === "Products" ? "Customer Success" : megaPanels[this.activeMenu].title;
        this.isMenuOpen = true;
        this.startMegaRenderLifecycle();
        this.render();
      });
    });

    this.shadowRoot?.querySelector(".mega-list")?.addEventListener("click", (event) => {
      const trigger = event.composedPath().find((node) => {
        return node instanceof HTMLElement && node.hasAttribute("data-mega-item");
      }) as HTMLElement | undefined;
      if (!trigger) return;
      event.preventDefault();
      const nextMegaItem = trigger.getAttribute("data-mega-item") ?? "Customer Success";
      if (this.isMenuOpen && this.activeMegaItem === nextMegaItem) {
        this.isMenuOpen = false;
        this.clearMegaRenderLifecycle();
        this.render();
        return;
      }

      this.activeMegaItem = nextMegaItem;
      this.isMenuOpen = true;
      this.startMegaRenderLifecycle();
      this.render();
    });

    this.shadowRoot?.removeEventListener("keydown", this.handleShadowKeyDown);
    this.shadowRoot?.addEventListener("keydown", this.handleShadowKeyDown);

    document.removeEventListener("click", this.handleOutsideClick);
    document.addEventListener("click", this.handleOutsideClick);
  }

  disconnectedCallback() {
    this.clearMegaRenderLifecycle();
    this.clearMegaMutationNoise();
    if (this.megaMeasureFrame !== null) window.cancelAnimationFrame(this.megaMeasureFrame);
    this.shadowRoot?.removeEventListener("keydown", this.handleShadowKeyDown);
    document.removeEventListener("click", this.handleOutsideClick);
  }

  private startMegaRenderLifecycle() {
    this.clearMegaRenderLifecycle();
    this.startMegaMutationNoise();
    this.megaRenderPhase = 1;
    MEGA_PHASE_DELAYS_MS.forEach((delay, index) => {
      const timer = window.setTimeout(() => {
        this.megaRenderPhase = index + 1;
        this.render();
      }, delay);
      this.megaPhaseTimers.push(timer);
    });
  }

  private clearMegaRenderLifecycle() {
    this.megaPhaseTimers.forEach((timer) => window.clearTimeout(timer));
    this.megaPhaseTimers = [];
    this.megaRenderPhase = 0;
    this.clearMegaMutationNoise();
  }

  private startMegaMutationNoise() {
    this.clearMegaMutationNoise();
    const startedAt = performance.now();
    this.megaMutationTimer = window.setInterval(() => {
      this.megaMutationCycle += 1;
      const root = this.shadowRoot;
      root?.querySelector(".mega")?.setAttribute("data-mutation-cycle", String(this.megaMutationCycle));
      root?.querySelector("crm-mega-panel-shell")?.setAttribute("data-runtime-phase", `${this.megaRenderPhase}-${this.megaMutationCycle}`);
      root?.querySelectorAll("crm-mega-list-item").forEach((host, index) => {
        host.setAttribute("data-focus-sync", `${this.megaMutationCycle}-${index % 4}`);
      });

      if (performance.now() - startedAt > MEGA_MUTATION_NOISE_MS) {
        this.clearMegaMutationNoise();
      }
    }, MEGA_MUTATION_INTERVAL_MS);
  }

  private clearMegaMutationNoise() {
    if (this.megaMutationTimer === null) return;
    window.clearInterval(this.megaMutationTimer);
    this.megaMutationTimer = null;
  }

  private queueMegaLayoutMeasurement() {
    if (!this.isMenuOpen || !this.shadowRoot) return;
    if (this.megaMeasureFrame !== null) window.cancelAnimationFrame(this.megaMeasureFrame);
    this.megaMeasureFrame = window.requestAnimationFrame(() => {
      this.megaMeasureFrame = null;
      const nav = this.shadowRoot?.querySelector("nav");
      if (!nav) return;
      const rect = nav.getBoundingClientRect();
      const nextMode: MegaLayoutMode = rect.width < 1240 ? "compact" : "wide";
      const nextHeight = Math.max(26, Math.min(34, Math.floor((window.innerHeight - rect.bottom - 24) / 16)));
      if (nextMode === this.megaLayoutMode && nextHeight === this.megaSurfaceHeight) return;
      this.megaLayoutMode = nextMode;
      this.megaSurfaceHeight = nextHeight;
      this.render();
    });
  }

  private handleOutsideClick = (event: MouseEvent) => {
    if (!this.isMenuOpen) return;
    const path = event.composedPath();
    if (path.includes(this)) return;
    this.isMenuOpen = false;
    this.clearMegaRenderLifecycle();
    this.render();
  };

  private handleShadowKeyDown = (event: Event) => {
    const keyboardEvent = event as KeyboardEvent;
    if (keyboardEvent.key === "Escape" && this.isMenuOpen) {
      keyboardEvent.preventDefault();
      this.isMenuOpen = false;
      this.clearMegaRenderLifecycle();
      this.render();
      return;
    }

    if (this.activeMenu !== "Products") return;
    const hosts = Array.from(this.shadowRoot?.querySelectorAll<HTMLElement>("crm-mega-list-item") ?? []);
    if (!hosts.length) return;
    const currentHost = keyboardEvent.composedPath().find((node) => node instanceof HTMLElement && node.tagName.toLowerCase() === "crm-mega-list-item") as HTMLElement | undefined;
    const currentIndex = currentHost ? hosts.indexOf(currentHost) : -1;
    const focusAt = (index: number) => {
      const anchor = hosts[index]?.shadowRoot?.querySelector<HTMLAnchorElement>("a");
      anchor?.focus();
    };

    if (keyboardEvent.key === "ArrowDown" || keyboardEvent.key === "ArrowUp") {
      keyboardEvent.preventDefault();
      const nextIndex = keyboardEvent.key === "ArrowDown"
        ? (currentIndex + 1 + hosts.length) % hosts.length
        : (currentIndex - 1 + hosts.length) % hosts.length;
      focusAt(nextIndex);
    }

    if (keyboardEvent.key === "Home") {
      keyboardEvent.preventDefault();
      focusAt(0);
    }

    if (keyboardEvent.key === "End") {
      keyboardEvent.preventDefault();
      focusAt(hosts.length - 1);
    }
  };
}

const topNavStyles = `
  :host{display:block;position:sticky;top:0;z-index:100;background:rgba(255,255,255,.86);backdrop-filter:blur(20px) saturate(1.1);border-bottom:1px solid rgba(174,189,208,.7);box-shadow:0 10px 30px rgba(30,51,84,.08);overflow:visible}
  nav{max-width:1440px;margin:auto;display:flex;align-items:center;gap:1.35rem;padding:1rem 2rem;position:relative;z-index:101;overflow:visible}
  .actions{margin-left:auto;display:flex;align-items:center;gap:1rem;font-weight:700;color:var(--text);white-space:nowrap}
  .search{display:flex;align-items:center;gap:.55rem;min-width:270px;padding:.72rem 1rem;border:1px solid var(--line);border-radius:999px;font-weight:800;color:var(--text);background:rgba(248,251,255,.92);box-shadow:inset 0 1px 0 rgba(255,255,255,.9)}
  .icon{font-size:1.1rem;line-height:1;color:var(--muted)}.contact{text-decoration:underline;text-decoration-color:rgba(1,118,211,.3);text-underline-offset:.2rem}.mobile{display:none}
  crm-nav-menu{flex:1}
  .mega{position:absolute;left:50%;right:auto;top:100%;z-index:999;width:100vw;display:grid;grid-template-columns:minmax(25rem,38%) 1fr;align-items:stretch;min-height:34rem;background:#ffffff;box-shadow:0 28px 80px rgba(30,51,84,.24);border:1px solid rgba(203,215,229,.95);border-top:0;opacity:0;visibility:hidden;transform:translate(-50%,-.35rem);transition:opacity .16s ease,transform .16s ease,visibility .16s ease;pointer-events:none;border-radius:0 0 28px 28px;overflow:hidden;isolation:isolate}
  .mega.open{opacity:1;visibility:visible;transform:translate(-50%,0);pointer-events:auto}
  .mega-list{position:relative;z-index:1;padding:2rem 2.2rem;max-height:34rem;overflow:auto;scrollbar-color:#8e8e8e #f4f6f9;scrollbar-width:thin;background:#ffffff}
  .mega-list a{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:1rem 1.1rem;border-radius:18px;color:#4a5871;font-size:1.08rem;font-weight:800;transition:background 160ms ease,transform 160ms ease,color 160ms ease}
  .mega-list a:hover,.mega-list a.active{background:#fff;color:var(--primary-deep);box-shadow:inset 0 0 0 1px var(--line),var(--small-shadow);transform:translateY(-1px)}
  .arrow{font-size:2rem;color:#8190a6;line-height:1}.active .arrow{color:var(--primary)}
  .mega-panel{position:relative;z-index:1;padding:3.6rem 4rem;background:linear-gradient(180deg,#f8fbff 0%,var(--primary-soft) 100%);overflow:auto;max-height:34rem}
  .mega-panel::before,.mega-panel::after{content:"";position:absolute;left:-1.3rem;width:.65rem;height:.65rem;background:#8e8e8e;clip-path:polygon(50% 0,100% 100%,0 100%)}
  .mega-panel::before{top:.45rem}.mega-panel::after{bottom:.45rem;transform:rotate(180deg)}
  .agent{display:grid;place-items:center;width:3.4rem;height:3.4rem;margin-bottom:2rem;border-radius:50%;background:#fff;box-shadow:0 12px 25px rgba(3,45,96,.14);font-size:1.8rem}
  .mega-panel h3{margin:0 0 1.3rem;color:#032d60;font-size:2rem;line-height:1.1;letter-spacing:-.04em}
  .mega-panel p{max-width:27rem;margin:0 0 1.8rem;color:#181818;font-size:1.18rem;line-height:1.45}
  .mega-panel .primary-link{display:inline-block;margin-bottom:4.2rem;color:#032d60;font-size:1.15rem;font-weight:900;text-decoration:underline;text-underline-offset:.18rem}
  .mega-panel .links{display:grid;gap:1.35rem}.mega-panel .links a{color:#032d60;font-size:1.08rem;font-weight:900}
  @media(max-width:1120px){.search,.contact,.globe{display:none}nav{gap:.85rem}.actions{gap:.75rem}}
  @media(max-width:820px){nav{padding:.85rem 1rem;flex-wrap:wrap}.mobile{display:inline-flex}.actions{margin-left:0;flex:1;justify-content:flex-end}crm-nav-menu{order:3;flex-basis:100%}.mega{display:none}}
`;

defineOnce("crm-home-page", createElementClass({
  styles: `
    :host{min-height:100vh;background:var(--canvas);overflow:visible}
    .page{position:relative;isolation:isolate;overflow:visible;background:linear-gradient(180deg,var(--canvas) 0%,#eef7ff 38%,var(--canvas) 100%)}
    .page::before{content:"";position:absolute;inset:5.7rem 0 auto auto;width:44vw;height:38rem;z-index:-1;background:radial-gradient(circle at top left,rgba(255,255,255,.8),transparent 34%),linear-gradient(135deg,var(--primary-soft),rgba(1,118,211,.22));clip-path:polygon(24% 0,100% 0,100% 100%,0 82%);opacity:.98}
    .page::after{content:"";position:absolute;left:-8rem;top:12rem;width:30rem;height:30rem;border-radius:50%;z-index:-1;background:radial-gradient(circle,rgba(255,255,255,.88) 0%,rgba(219,239,255,.7) 54%,transparent 72%)}
    crm-top-nav{position:sticky;top:0;z-index:50}
    main{position:relative;z-index:1;display:grid;gap:clamp(3.2rem,7vw,6.5rem);padding-bottom:5rem}
    crm-enterprise-shadow-region{position:absolute;left:-9999px;top:0;width:1px;height:1px;opacity:.01;pointer-events:none;z-index:0}
  `,
  render: () => `<div class="page"><crm-top-nav data-testid="crm-top-nav"></crm-top-nav><crm-enterprise-shadow-region data-testid="enterprise-shadow-noise"></crm-enterprise-shadow-region><main><crm-hero-section data-testid="crm-hero-section"></crm-hero-section><crm-trusted-bar></crm-trusted-bar><crm-feature-grid data-testid="crm-feature-grid"></crm-feature-grid><crm-pipeline-section data-testid="crm-pipeline-section"></crm-pipeline-section><crm-metric-section data-testid="crm-metric-section"></crm-metric-section><crm-activity-section data-testid="crm-activity-section"></crm-activity-section><crm-pricing-section data-testid="crm-pricing-section"></crm-pricing-section><crm-faq-section data-testid="crm-faq-section"></crm-faq-section><crm-cta-section></crm-cta-section></main><crm-footer data-testid="crm-footer"></crm-footer></div>`
}));

defineOnce("crm-top-nav", CrmTopNavElement);
defineOnce("crm-shadow-hop-1", createShadowNestElement(1, "crm-shadow-hop-2"));
defineOnce("crm-shadow-hop-2", createShadowNestElement(2, "crm-shadow-hop-3"));
defineOnce("crm-shadow-hop-3", createShadowNestElement(3, "crm-shadow-hop-4"));
defineOnce("crm-shadow-hop-4", createShadowNestElement(4, "crm-shadow-hop-5"));
defineOnce("crm-shadow-hop-5", createShadowNestElement(5, "crm-shadow-hop-6"));
defineOnce("crm-shadow-hop-6", createShadowNestElement(6, "crm-shadow-hop-target"));
defineOnce("crm-shadow-hop-target", createElementClass({ styles: `:host{display:contents}`, render: () => `<slot></slot>` }));
defineOnce("crm-mega-list-item", createElementClass({ styles: `a{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:1rem 1.1rem;border-radius:.35rem;color:#686868;font-size:1.18rem;font-weight:800}a:hover,a:focus,:host([active="true"]) a{background:#eaf5fe;color:#032d60}.arrow{font-size:2rem;color:#747474;line-height:1}:host([active="true"]) .arrow{color:#032d60}`, render: (el) => `<a data-mega-item="${el.getAttribute("data-mega-item") ?? ""}" href="#products" role="menuitem" tabindex="${el.getAttribute("active") === "true" ? "0" : "-1"}"><span>${el.getAttribute("label") ?? "Item"}</span><span class="arrow">›</span></a>` }));
defineOnce("crm-shadow-hop-7", createShadowNestElement(7, "crm-shadow-hop-8"));
defineOnce("crm-shadow-hop-8", createShadowNestElement(8, "crm-shadow-hop-9"));
defineOnce("crm-shadow-hop-9", createShadowNestElement(9, "crm-shadow-hop-10"));
defineOnce("crm-shadow-hop-10", createShadowNestElement(10, "crm-shadow-hop-11"));
defineOnce("crm-shadow-hop-11", createShadowNestElement(11, "crm-shadow-hop-12"));
defineOnce("crm-shadow-hop-12", createShadowNestElement(12, "crm-shadow-hop-target"));
defineOnce("crm-render-layer", createMiddlewareElement("render-layer"));
defineOnce("crm-permission-gate", createMiddlewareElement("permission-gate"));
defineOnce("crm-accessibility-node", createMiddlewareElement("accessibility-node"));
defineOnce("crm-link-resolver", createMiddlewareElement("link-resolver"));
defineOnce("crm-analytics-anchor", createMiddlewareElement("analytics-anchor"));
defineOnce("crm-enterprise-shadow-region", createElementClass({ styles: `:host{display:block}.region{display:grid;gap:1px}`, render: () => `<div class="region" aria-hidden="true">${enterpriseNoiseGroups.map((group) => `<crm-enterprise-shadow-group group="${group}"></crm-enterprise-shadow-group>`).join("")}</div>` }));
defineOnce("crm-enterprise-shadow-group", createElementClass({ styles: `:host{display:block}.group{display:grid;grid-template-columns:repeat(3,1fr);gap:1px}`, render: (el) => { const group = el.getAttribute("group") ?? "runtime"; return `<section class="group" data-shadow-group="${group}">${Array.from({ length: ENTERPRISE_NOISE_ITEMS_PER_GROUP }, (_, index) => `<crm-enterprise-noise-node group="${group}" index="${index + 1}"></crm-enterprise-noise-node>`).join("")}</section>`; } }));
defineOnce("crm-enterprise-noise-node", createElementClass({ styles: `:host{display:block}.node{min-width:1px;min-height:1px;color:transparent}.meta{display:inline-block;width:1px;height:1px;overflow:hidden}`, render: (el) => { const group = el.getAttribute("group") ?? "runtime"; const index = el.getAttribute("index") ?? "0"; return `<crm-render-layer data-runtime-state="${group}-${index}"><crm-permission-gate><crm-accessibility-node><crm-analytics-anchor><span class="node" data-node-kind="${group}" data-node-index="${index}"><span class="meta">${group} runtime node ${index}</span></span></crm-analytics-anchor></crm-accessibility-node></crm-permission-gate></crm-render-layer>`; } }));
defineOnce("crm-mega-panel-shell", createElementClass({ styles: `.mega-panel{position:relative;padding:3.6rem 4rem;background:#eaf5fe;overflow:auto}.mega-panel::before,.mega-panel::after{content:"";position:absolute;left:-1.3rem;width:.65rem;height:.65rem;background:#8e8e8e;clip-path:polygon(50% 0,100% 100%,0 100%)}.mega-panel::before{top:.45rem}.mega-panel::after{bottom:.45rem;transform:rotate(180deg)}:host([layout-mode="compact"]) .mega-panel{padding:2.5rem 2.8rem}`, render: (el) => `<section class="mega-panel" style="max-height:${el.getAttribute("surface-height") ?? "34"}rem"><crm-shadow-hop-1 data-testid="mega-panel-shadow-chain"><crm-mega-panel-frame eyebrow="${el.getAttribute("eyebrow") ?? ""}" title="${el.getAttribute("title") ?? ""}" copy="${el.getAttribute("copy") ?? ""}" cta-label="${el.getAttribute("cta-label") ?? ""}" cta-href="${el.getAttribute("cta-href") ?? "#products"}" featured-links="${el.getAttribute("featured-links") ?? ""}" reference-links="${el.getAttribute("reference-links") ?? ""}" badges="${el.getAttribute("badges") ?? ""}" phase="${el.getAttribute("phase") ?? "0"}" layout-mode="${el.getAttribute("layout-mode") ?? "wide"}"></crm-mega-panel-frame></crm-shadow-hop-1></section>` }));
defineOnce("crm-mega-panel-frame", createElementClass({ styles: `.frame{display:grid;gap:1.25rem}.eyebrow{font:900 .82rem Aptos,"Segoe UI",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#54698d}`, render: (el) => `<section class="frame"><div class="eyebrow">${el.getAttribute("eyebrow") ?? "CRM workspace"}</div><crm-mega-panel-body title="${el.getAttribute("title") ?? ""}" copy="${el.getAttribute("copy") ?? ""}" cta-label="${el.getAttribute("cta-label") ?? ""}" cta-href="${el.getAttribute("cta-href") ?? "#products"}" featured-links="${el.getAttribute("featured-links") ?? ""}" reference-links="${el.getAttribute("reference-links") ?? ""}" badges="${el.getAttribute("badges") ?? ""}" phase="${el.getAttribute("phase") ?? "0"}"></crm-mega-panel-body></section>` }));
defineOnce("crm-mega-panel-body", createElementClass({ styles: `.body{display:grid;gap:1.35rem}.agent{display:grid;place-items:center;width:3.4rem;height:3.4rem;border-radius:50%;background:#fff;box-shadow:0 12px 25px rgba(3,45,96,.14);font-size:1.8rem}h3{margin:0;color:#032d60;font-size:2rem;line-height:1.1;letter-spacing:-.04em}p{max-width:29rem;margin:0;color:#181818;font-size:1.12rem;line-height:1.5}.loading{display:grid;gap:.85rem}.loading-line{height:.95rem;border-radius:999px;background:linear-gradient(90deg,rgba(255,255,255,.45),rgba(255,255,255,.85),rgba(255,255,255,.45));background-size:200% 100%;animation:megaShimmer 1.1s linear infinite}.loading-line.short{width:42%}.loading-line.mid{width:68%}.primary-link{display:inline-block;color:#032d60;font-size:1.15rem;font-weight:900;text-decoration:underline;text-underline-offset:.18rem}.clusters{display:grid;gap:1.1rem}.badges{display:flex;gap:.55rem;flex-wrap:wrap}@keyframes megaShimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`, render: (el) => { const phase = Number(el.getAttribute("phase") ?? "0"); const badges = (el.getAttribute("badges") ?? "").split("||").filter(Boolean); return `<section class="body"><div class="agent">☁</div><h3 data-testid="mega-panel-title">${el.getAttribute("title") ?? ""}</h3><p>${el.getAttribute("copy") ?? ""}</p><div class="badges">${badges.map((badge) => `<crm-mega-link-meta label="${badge}"></crm-mega-link-meta>`).join("")}</div>${phase >= 2 ? `<crm-shadow-hop-1 data-testid="mega-primary-link-chain"><crm-shadow-hop-7><a class="primary-link" data-testid="mega-panel-primary-link" href="${el.getAttribute("cta-href") ?? "#products"}">${el.getAttribute("cta-label") ?? "Explore"}</a></crm-shadow-hop-7></crm-shadow-hop-1>` : `<div class="loading" data-testid="mega-panel-loading"><div class="loading-line short"></div><div class="loading-line"></div></div>`}${phase >= 3 ? `<div class="clusters"><crm-mega-link-group heading="Featured paths" links="${el.getAttribute("featured-links") ?? ""}" link-prefix="mega-panel-link"></crm-mega-link-group><crm-mega-link-group heading="Reference material" links="${el.getAttribute("reference-links") ?? ""}" link-prefix="mega-reference-link"></crm-mega-link-group></div>` : `<div class="loading"><div class="loading-line mid"></div><div class="loading-line"></div><div class="loading-line short"></div></div>`}</section>`; } }));
defineOnce("crm-mega-link-group", createElementClass({ styles: `.group{display:grid;gap:.8rem}.heading{font:900 .84rem Aptos,"Segoe UI",sans-serif;color:#54698d;text-transform:uppercase;letter-spacing:.05em}`, render: (el) => `<section class="group"><div class="heading">${el.getAttribute("heading") ?? "Links"}</div><crm-mega-link-cluster links="${el.getAttribute("links") ?? ""}" link-prefix="${el.getAttribute("link-prefix") ?? "mega-panel-link"}"></crm-mega-link-cluster></section>` }));
defineOnce("crm-mega-link-cluster", createElementClass({ styles: `.links{display:grid;gap:.8rem}.decoys{display:grid;gap:.6rem;opacity:.16;max-height:6rem;overflow:hidden}.decoy{padding:.18rem 0;color:#032d60;font-size:.98rem;font-weight:800}`, render: (el) => `<div class="links">${(el.getAttribute("links") ?? "").split("||").filter(Boolean).map((entry, index) => { const [label, summary, href] = entry.split("~~"); return `<crm-render-layer data-runtime-state="link-${index + 1}"><crm-permission-gate><crm-accessibility-node><crm-link-resolver><crm-shadow-hop-1 data-link-index="${index + 1}"><crm-shadow-hop-7><crm-mega-link-row label="${label}" summary="${summary}" href="${href}" data-testid="${el.getAttribute("link-prefix") ?? "mega-panel-link"}-${index + 1}"></crm-mega-link-row></crm-shadow-hop-7></crm-shadow-hop-1></crm-link-resolver></crm-accessibility-node></crm-permission-gate></crm-render-layer>`; }).join("")}<div class="decoys" aria-hidden="true">${megaDecoyLinks.map((link, index) => `<crm-render-layer data-runtime-state="decoy-${index + 1}"><crm-permission-gate><crm-accessibility-node><crm-analytics-anchor><crm-shadow-hop-1><crm-shadow-hop-7><div class="decoy">${link}</div></crm-shadow-hop-7></crm-shadow-hop-1></crm-analytics-anchor></crm-accessibility-node></crm-permission-gate></crm-render-layer>`).join("")}</div></div>` }));
defineOnce("crm-mega-link-row", createElementClass({ styles: `.row{display:grid;gap:.2rem;padding:.2rem 0}.summary{color:#54698d;font-size:.86rem;line-height:1.35}`, render: (el) => `<div class="row"><crm-mega-link-item label="${el.getAttribute("label") ?? "Link"}" href="${el.getAttribute("href") ?? "#products"}" data-testid="${el.getAttribute("data-testid") ?? "mega-panel-link"}"></crm-mega-link-item><div class="summary">${el.getAttribute("summary") ?? "Related CRM guidance"}</div></div>` }));
defineOnce("crm-mega-link-meta", createElementClass({ styles: `.meta{padding:.35rem .65rem;border-radius:999px;background:rgba(255,255,255,.8);font:800 .8rem Aptos,"Segoe UI",sans-serif;color:#032d60}`, render: (el) => `<span class="meta">${el.getAttribute("label") ?? "Metadata"}</span>` }));
defineOnce("crm-mega-link-item", createElementClass({ styles: `a{color:#032d60;font-size:1.08rem;font-weight:900}`, render: (el) => `<a href="${el.getAttribute("href") ?? "#products"}" data-testid="${el.getAttribute("data-testid") ?? "mega-panel-link"}">${el.getAttribute("label") ?? "Link"}</a>` }));

defineOnce("crm-logo", createElementClass({ styles: `.logo{display:flex;align-items:center;gap:.8rem;color:var(--text);font-weight:800;letter-spacing:-.03em}.mark{display:grid;place-items:center;width:3rem;height:3rem;border-radius:14px;background:#fff;box-shadow:var(--small-shadow);border:1px solid var(--line);overflow:hidden}img{width:2.2rem;height:2.2rem;object-fit:contain}.word{display:grid;line-height:1.02}.word strong{font-size:1rem}.word span{color:var(--muted);font-size:.78rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase}`, render: () => { const pageHost = document.querySelector("crm-home-page"); const logoSrc = pageHost?.getAttribute("data-logo-src") ?? ""; return `<a class="logo" href="/"><span class="mark">${logoSrc ? `<img src="${logoSrc}" alt="CRM logo">` : `<span>CRM</span>`}</span><span class="word"><strong>CRM Demo</strong><span>Customer workspace</span></span></a>`; } }));
defineOnce("crm-nav-menu", createElementClass({ styles: `.menu{display:flex;align-items:center;gap:.25rem;flex-wrap:wrap}`, render: () => `<div class="menu"><slot></slot></div>` }));
defineOnce("crm-nav-item", createElementClass({ styles: `a{display:flex;align-items:center;gap:.45rem;padding:.85rem .78rem;border-radius:.35rem;font:800 .98rem Aptos,"Segoe UI",sans-serif;color:#032d60}a:hover,a:focus,:host([active="true"]) a{background:#eaf5fe;color:#0176d3}.chev{font-size:.9rem;color:#032d60}`, render: (el) => { const label = el.getAttribute("label") ?? "Item"; const isMegaTrigger = label === "Products"; const expanded = el.getAttribute("expanded") === "true"; return `<a href="#${label.toLowerCase()}" ${isMegaTrigger ? `aria-haspopup="menu" aria-expanded="${expanded ? "true" : "false"}" aria-controls="products-mega-panel"` : ""}><span>${label}</span>${isMegaTrigger ? '<span class="chev">⌄</span>' : ""}</a>`; } }));
defineOnce("crm-button", createElementClass({ styles: `a{display:inline-flex;align-items:center;justify-content:center;gap:.45rem;min-height:2.9rem;padding:.8rem 1.35rem;border-radius:999px;font:900 1rem var(--font-body);transition:background .18s ease,color .18s ease,transform .18s ease,box-shadow .18s ease;border:1px solid transparent}.default{background:var(--primary);color:#fff;box-shadow:0 12px 24px rgba(1,118,211,.22)}.green{background:var(--success);color:#fff;box-shadow:0 12px 24px rgba(46,132,74,.18)}.plain{background:transparent;color:var(--text);padding:.6rem .25rem}.plain::before{content:"♟";font-size:1.1rem}.default:hover{background:var(--primary-deep)}.green:hover{background:#22683a}.plain:hover{color:var(--primary)}.default:hover,.green:hover{transform:translateY(-1px)}`, render: (el) => `<a class="${el.getAttribute("variant") ?? "default"}" href="${el.getAttribute("href") ?? "/login"}"><slot>${el.getAttribute("label") ?? "Login"}</slot></a>` }));
defineOnce("crm-badge", createElementClass({ styles: `.badge{display:inline-flex;border-radius:999px;padding:.45rem .8rem;background:#fff;color:var(--primary-deep);border:1px solid var(--line);box-shadow:var(--small-shadow);font:900 .78rem var(--font-body);letter-spacing:.06em;text-transform:uppercase}`, render: (el) => `<span class="badge">${el.getAttribute("label") ?? "Live pipeline"}</span>` }));
defineOnce("crm-avatar", createElementClass({ styles: `.avatar{display:grid;place-items:center;width:2rem;height:2rem;border-radius:50%;background:#0176d3;color:#fff;border:2px solid #fff;font:800 .72rem Aptos,"Segoe UI",sans-serif}`, render: (el) => `<span class="avatar">${el.getAttribute("label") ?? "AL"}</span>` }));
defineOnce("crm-icon-badge", createElementClass({ styles: `.icon{display:grid;place-items:center;width:2.4rem;height:2.4rem;border-radius:.7rem;background:#eaf5fe;color:#0176d3;font-weight:900}`, render: (el) => `<span class="icon">${el.getAttribute("icon") ?? "*"}</span>` }));

defineOnce("crm-hero-section", createElementClass({ styles: `.hero{max-width:1280px;margin:auto;padding:clamp(3.5rem,8vw,6.8rem) 2rem 1rem;display:grid;grid-template-columns:minmax(0,1fr) minmax(360px,.92fr);gap:clamp(2rem,5vw,4rem);align-items:center}@media(max-width:900px){.hero{grid-template-columns:1fr;padding-inline:1rem}}`, render: () => `<section class="hero"><crm-hero-copy></crm-hero-copy><crm-hero-dashboard-preview></crm-hero-dashboard-preview></section>` }));
defineOnce("crm-hero-copy", createElementClass({ styles: `h1{font-size:clamp(3rem,6.5vw,5.6rem);line-height:.98;margin:1rem 0 1.3rem;letter-spacing:-.055em;color:var(--text);font-weight:900;font-family:var(--font-display)}p{max-width:42rem;font:1.14rem/1.65 var(--font-body);color:var(--muted)}.actions{display:flex;gap:1rem;align-items:center;flex-wrap:wrap;margin-top:1.9rem}.outline{display:inline-flex;align-items:center;min-height:2.9rem;padding:.8rem 1.35rem;border:1px solid var(--line-strong);border-radius:999px;color:var(--text);background:#fff;font-weight:900;box-shadow:var(--small-shadow)}.outline:hover{background:var(--primary-soft)}`, render: () => `<div><crm-badge label="CRM demo workspace"></crm-badge><h1>Run sales, service, and AI workflows from one CRM command center.</h1><p>Unite pipeline, customer activity, forecasting, and team workflows in a homepage styled to match the rest of this CRM app shell.</p><div class="actions"><crm-shadow-hop-1 data-testid="hero-login-shadow-chain"><crm-button data-testid="hero-login-button" href="/login" label="Start free trial"></crm-button></crm-shadow-hop-1><a class="outline" href="/login">Watch demo</a></div></div>` }));
defineOnce("crm-hero-dashboard-preview", createElementClass({ styles: `.panel{position:relative;display:grid;gap:1rem;padding:1.1rem;border-radius:28px;background:var(--card);box-shadow:var(--shadow);border:1px solid rgba(203,215,229,.95);backdrop-filter:blur(14px)}.panel::before{content:"AI CRM";position:absolute;right:1rem;top:-1rem;padding:.45rem .75rem;border-radius:999px;background:#1f2a44;color:#fff;font-weight:900}.avatars{display:flex;margin-left:.35rem}crm-avatar{margin-left:-.35rem}`, render: () => `<aside class="panel"><crm-dashboard-card title="Quarter forecast" value="$4.8M"></crm-dashboard-card><crm-dashboard-card title="Commit coverage" value="3.4x"></crm-dashboard-card><crm-dashboard-card title="Risk alerts" value="17"></crm-dashboard-card><div class="avatars"><crm-avatar label="AL"></crm-avatar><crm-avatar label="MK"></crm-avatar><crm-avatar label="DN"></crm-avatar></div></aside>` }));
defineOnce("crm-dashboard-card", createElementClass({ styles: `.card{padding:1.05rem;border:1px solid #d8dde6;border-radius:1rem;background:linear-gradient(135deg,#fff,#f3f9ff)}.label{font:800 .72rem Aptos,"Segoe UI",sans-serif;color:#54698d;text-transform:uppercase}.value{font-size:2.35rem;font-weight:900;letter-spacing:-.05em;color:#032d60}`, render: (el) => `<div class="card"><div class="label">${el.getAttribute("title")}</div><div class="value">${el.getAttribute("value")}</div></div>` }));

defineOnce("crm-trusted-bar", createElementClass({ styles: `.wrap{max-width:1280px;margin:auto;padding:0 2rem}.bar{display:grid;grid-template-columns:repeat(6,1fr);gap:.8rem}.caption{text-align:center;margin-bottom:1.2rem;font-weight:900;color:var(--text)}@media(max-width:760px){.wrap{padding:0 1rem}.bar{grid-template-columns:repeat(2,1fr)}}`, render: () => `<section class="wrap"><div class="caption">Trusted by growing customer teams</div><div class="bar">${logos.map((logo) => `<crm-logo-pill label="${logo}"></crm-logo-pill>`).join("")}</div></section>` }));
defineOnce("crm-logo-pill", createElementClass({ styles: `.pill{padding:1rem;border:1px solid rgba(203,215,229,.95);border-radius:18px;background:var(--card);text-align:center;font:900 .85rem var(--font-body);color:var(--text);box-shadow:var(--small-shadow);backdrop-filter:blur(14px)}`, render: (el) => `<div class="pill">${el.getAttribute("label")}</div>` }));

defineOnce("crm-feature-grid", createElementClass({ styles: `.grid{max-width:1280px;margin:auto;padding:0 2rem;display:grid;grid-template-columns:repeat(3,1fr);gap:1.15rem}.head{grid-column:1/-1;display:flex;justify-content:space-between;gap:1rem;align-items:end;text-align:left}h2{font-size:clamp(2.1rem,4.8vw,3.7rem);line-height:1;letter-spacing:-.045em;margin:0;color:#032d60}.sub{max-width:32rem;color:#181818;font-size:1.05rem;line-height:1.5}@media(max-width:900px){.grid{grid-template-columns:1fr;padding:0 1rem}.head{display:block}}`, render: () => `<section id="products" class="grid"><div class="head"><h2>Explore products built around your customer.</h2><p class="sub">Sales, service, marketing, analytics, and AI-ready workflows rendered as reusable Web Components.</p></div>${features.map(([title, copy], index) => `<crm-feature-card title="${title}" copy="${copy}" index="${index + 1}"></crm-feature-card>`).join("")}</section>` }));
defineOnce("crm-feature-card", createElementClass({ styles: `.card{min-height:12rem;padding:1.25rem;border:1px solid rgba(203,215,229,.95);border-radius:20px;background:var(--card);box-shadow:var(--small-shadow);transition:transform .18s ease,box-shadow .18s ease;backdrop-filter:blur(14px)}.card:hover{transform:translateY(-4px);box-shadow:var(--shadow)}.title{font-size:1.22rem;font-weight:900;margin:.75rem 0 .45rem;color:var(--text)}.copy{font:.94rem/1.55 var(--font-body);color:var(--muted)}`, render: (el) => `<article class="card"><crm-icon-badge icon="${el.getAttribute("index")}"></crm-icon-badge><div class="title">${el.getAttribute("title")}</div><div class="copy">${el.getAttribute("copy")}</div></article>` }));

defineOnce("crm-pipeline-section", createElementClass({ styles: `.wrap{max-width:1280px;margin:auto;padding:0 2rem}h2{font-size:clamp(2rem,4.5vw,3.5rem);letter-spacing:-.045em;margin:0 0 1.2rem;color:#032d60}.board{display:grid;grid-template-columns:repeat(5,1fr);gap:.9rem}@media(max-width:960px){.wrap{padding:0 1rem}.board{grid-template-columns:1fr}}`, render: () => `<section id="pipeline" class="wrap"><h2>See every deal move from lead to close.</h2><div class="board">${columns.map((column, columnIndex) => `<crm-pipeline-column title="${column}">${deals.slice(columnIndex * 4, columnIndex * 4 + 4).map((deal) => `<crm-deal-card name="${deal.name}" value="${deal.value}" owner="${deal.owner}"></crm-deal-card>`).join("")}</crm-pipeline-column>`).join("")}</div></section>` }));
defineOnce("crm-pipeline-column", createElementClass({ styles: `.col{min-height:20rem;padding:.8rem;border:1px solid #d8dde6;background:#f3f9ff;border-radius:1rem}.title{font:900 .86rem Aptos,"Segoe UI",sans-serif;margin:.25rem .25rem .8rem;color:#032d60}.stack{display:grid;gap:.7rem}`, render: (el) => `<div class="col"><div class="title">${el.getAttribute("title")}</div><div class="stack"><slot></slot></div></div>` }));
defineOnce("crm-deal-card", createElementClass({ styles: `.deal{padding:.85rem;border-radius:.75rem;background:#fff;border:1px solid #d8dde6}.name{font-weight:900;color:#032d60}.meta{display:flex;justify-content:space-between;align-items:center;margin-top:.7rem;font:800 .78rem Aptos,"Segoe UI",sans-serif;color:#54698d}`, render: (el) => `<article class="deal"><div class="name">${el.getAttribute("name")}</div><div class="meta"><span>${el.getAttribute("value")}</span><crm-avatar label="${el.getAttribute("owner")}"></crm-avatar></div></article>` }));

defineOnce("crm-metric-section", createElementClass({ styles: `.metrics{max-width:1280px;margin:auto;padding:0 2rem;display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}@media(max-width:820px){.metrics{grid-template-columns:repeat(2,1fr);padding:0 1rem}}`, render: () => `<section class="metrics">${metrics.map((metric, index) => `<crm-metric-card label="${metric}" value="${index % 3 === 0 ? "$" + (2 + index) + ".4M" : 64 + index * 2 + "%"}"></crm-metric-card>`).join("")}</section>` }));
defineOnce("crm-metric-card", createElementClass({ styles: `.metric{padding:1.2rem;border-radius:1rem;background:#032d60;color:#fff}.value{font-size:2rem;font-weight:900;letter-spacing:-.04em}.label{font:800 .78rem Aptos,"Segoe UI",sans-serif;color:#90d0fe}`, render: (el) => `<div class="metric"><div class="value">${el.getAttribute("value")}</div><div class="label">${el.getAttribute("label")}</div></div>` }));

defineOnce("crm-activity-section", createElementClass({ styles: `.feed{max-width:1280px;margin:auto;padding:0 2rem;display:grid;grid-template-columns:.75fr 1.25fr;gap:1.25rem;align-items:start}h2{font-size:clamp(2rem,4.6vw,3.4rem);line-height:1;letter-spacing:-.045em;margin:0;color:#032d60}.items{display:grid;gap:.65rem}@media(max-width:850px){.feed{grid-template-columns:1fr;padding:0 1rem}}`, render: () => `<section class="feed"><h2>Recent activity, ready for every team.</h2><div class="items">${activities.map((activity, index) => `<crm-activity-item text="${activity}" time="${index + 2}m ago"></crm-activity-item>`).join("")}</div></section>` }));
defineOnce("crm-activity-item", createElementClass({ styles: `.item{display:flex;align-items:center;gap:.8rem;padding:.9rem 1rem;border-radius:.75rem;background:#fff;border:1px solid #d8dde6}.dot{width:.72rem;height:.72rem;border-radius:50%;background:#2e844a}.text{flex:1;font:800 .86rem Aptos,"Segoe UI",sans-serif;color:#032d60}.time{font:.75rem Aptos,"Segoe UI",sans-serif;color:#54698d}`, render: (el) => `<div class="item"><span class="dot"></span><span class="text">${el.getAttribute("text")}</span><span class="time">${el.getAttribute("time")}</span></div>` }));

defineOnce("crm-pricing-section", createElementClass({ styles: `.pricing{max-width:1280px;margin:auto;padding:0 2rem;display:grid;grid-template-columns:repeat(3,1fr);gap:1rem}@media(max-width:820px){.pricing{grid-template-columns:1fr;padding:0 1rem}}`, render: () => `<section id="pricing" class="pricing">${pricing.map(([name, price, copy]) => `<crm-pricing-card name="${name}" price="${price}" copy="${copy}"></crm-pricing-card>`).join("")}</section>` }));
defineOnce("crm-pricing-card", createElementClass({ styles: `.price{padding:1.5rem;border:1px solid rgba(203,215,229,.95);border-radius:24px;background:var(--card);box-shadow:var(--shadow);backdrop-filter:blur(14px)}.name{font:900 .9rem var(--font-body);color:var(--muted)}.amount{font-size:3rem;font-weight:900;letter-spacing:-.06em;margin:.7rem 0;color:var(--text);font-family:var(--font-display)}.copy{font:.92rem/1.6 var(--font-body);color:var(--muted);margin-bottom:1.2rem}`, render: (el) => `<article class="price"><div class="name">${el.getAttribute("name")}</div><div class="amount">${el.getAttribute("price")}</div><div class="copy">${el.getAttribute("copy")}</div><crm-button href="/login" label="Login"></crm-button></article>` }));

defineOnce("crm-faq-section", createElementClass({ styles: `.faq{max-width:920px;margin:auto;padding:0 2rem;display:grid;gap:.7rem}@media(max-width:760px){.faq{padding:0 1rem}}`, render: () => `<section class="faq">${faqs.map((faq) => `<crm-faq-item question="${faq}"></crm-faq-item>`).join("")}</section>` }));
defineOnce("crm-faq-item", createElementClass({ styles: `.q{padding:1rem 1.2rem;border-radius:.75rem;background:#fff;border:1px solid #d8dde6}.question{font:900 1rem Aptos,"Segoe UI",sans-serif;color:#032d60}.answer{margin-top:.45rem;font:.9rem/1.6 Aptos,"Segoe UI",sans-serif;color:#444}`, render: (el) => `<details class="q"><summary class="question">${el.getAttribute("question")}</summary><div class="answer">Yes. This CRM demo is designed around configurable revenue workflows, clean permissions, and fast adoption.</div></details>` }));
defineOnce("crm-cta-section", createElementClass({ styles: `.cta{max-width:1280px;margin:auto;padding:3.4rem 2rem;text-align:center;border-radius:28px;background:var(--card);border:1px solid rgba(203,215,229,.95);box-shadow:var(--shadow);backdrop-filter:blur(14px)}h2{font-size:clamp(2.2rem,5.5vw,4.4rem);line-height:1;letter-spacing:-.055em;margin:0 0 1.2rem;color:var(--text);font-family:var(--font-display)}`, render: () => `<section class="cta"><h2>Start building stronger customer relationships.</h2><crm-button href="/login" label="Get started"></crm-button></section>` }));
defineOnce("crm-footer", createElementClass({ styles: `.footer{border-top:1px solid rgba(174,189,208,.7);background:#1f2a44;color:#fff}.grid{max-width:1280px;margin:auto;padding:3rem 2rem;display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}@media(max-width:760px){.grid{grid-template-columns:1fr 1fr;padding:2rem 1rem}}`, render: () => `<footer id="footer" class="footer"><div class="grid">${footerColumns.map((column, index) => `<crm-footer-column title="${column}">${footerLinks.slice(index * 4, index * 4 + 4).map((link) => `<crm-footer-link label="${link}"></crm-footer-link>`).join("")}</crm-footer-column>`).join("")}</div></footer>` }));
defineOnce("crm-footer-column", createElementClass({ styles: `.title{font:900 .85rem Aptos,"Segoe UI",sans-serif;color:#90d0fe;margin-bottom:.8rem}.links{display:grid;gap:.5rem}`, render: (el) => `<div><div class="title">${el.getAttribute("title")}</div><div class="links"><slot></slot></div></div>` }));
defineOnce("crm-footer-link", createElementClass({ styles: `a{display:block;font:.86rem Aptos,"Segoe UI",sans-serif;color:#ffffffcc}a:hover{color:#90d0fe}`, render: (el) => `<a href="/login">${el.getAttribute("label")}</a>` }));

export {};
