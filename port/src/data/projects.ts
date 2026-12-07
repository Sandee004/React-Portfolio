import type { Project } from "../components/ProjectModal";

export const projects: Project[] = [
  {
    title: "Pick",
    category: "Delivery Platform",
    description:
      "A delivery app live on the Play Store and App Store. Customers see the price upfront, track their rider on a map, and pay by card, transfer or cash. Rider payouts are automated, with a safeguard against paying twice.",
    tech: ["React Native (Expo)", "Supabase", "Paystack", "PostgreSQL"],
    image: "/pick.jpeg",
    githubLink: "https://pick.ng/",
    storeLinks: [
      {
        label: "Play Store",
        url: "https://play.google.com/store/apps/details?id=com.picklimited.app",
      },
      {
        label: "App Store",
        url: "https://apps.apple.com/app/pick-request-a-delivery/id6803471737",
      },
    ],
    caseStudy: {
      overview:
        "Pick is a delivery app for Nigeria, live on the Play Store and the App Store. A customer requests a delivery, sees the price up front, pays by card, bank transfer or cash, and follows the rider on a live map. Riders are identity-checked before they can take jobs. I built it from scratch.",
      why: "Sending a package across town usually meant haggling over price, repeated phone calls, and handing goods to someone you could not vouch for. Pick puts the price, the rider and the progress in front of everyone involved.",
      flowTitle: "What happens when someone sends a package",
      flow: [
        {
          title: "Request and price",
          detail:
            "The customer enters pickup and drop-off and sees the full price before confirming anything.",
        },
        {
          title: "Pay",
          detail:
            "Card and bank transfer payments run through Paystack. Cash on delivery skips online payment and settles with the rider.",
        },
        {
          title: "Match and track",
          detail:
            "A verified rider accepts the job. The customer follows the rider live on a map and can share a tracking link with the recipient.",
        },
        {
          title: "Prove delivery",
          detail:
            "The rider completes the drop with photo proof, and the recipient confirms with a delivery PIN.",
        },
        {
          title: "Pay out the rider",
          detail:
            "Rider payouts are automated and confirmed through Paystack webhooks.",
        },
      ],
      decisions: [
        {
          title: "One guard against paying twice",
          detail:
            "Webhooks and retries can deliver the same event more than once. Before a transfer is attempted, the payout is marked as processing, so a repeated event finds it already taken and stops. A rider is paid once per job.",
        },
        {
          title: "One handler for both payment events",
          detail:
            "Incoming charges and outgoing transfers arrive as different Paystack events. A single webhook handler processes both, so money in and money out are reconciled in one place.",
        },
        {
          title: "Recovering interrupted payments",
          detail:
            "If the app is closed or killed in the middle of a bank transfer, the pending transaction is saved on the device. On the next launch a recovery prompt lets the customer pick up where they left off instead of starting over.",
        },
        {
          title: "Working within the provider’s network rules",
          detail:
            "Some Paystack calls are only accepted from a whitelisted IP address. A small proxy on a fixed-IP host forwards those requests. I also moved the project from Flutterwave to Paystack along the way.",
        },
        {
          title: "One entry point for sign-up",
          detail:
            "Sign-up and OTP verification run through a single Supabase Edge Function, so account creation has one place to validate input instead of several. Riders then go through identity checks before they can accept jobs.",
        },
        {
          title: "An admin panel to run the operation",
          detail:
            "A React and TypeScript panel on Supabase lets the team manage accounts. Creating a rider account validates the input, checks for duplicates and writes the related records in three transactional steps.",
        },
      ],
    },
  },
  {
    title: "Kredo",
    category: "Pre-Accounting Engine",
    description:
      "A privacy-first, local AI pre-accounting engine for Nigerian bank statements. Ingests messy PDF and Excel exports, validates running balance math row-by-row, and auto-classifies transactions using deterministic rules and an offline language model before exporting to Zoho Books or Xero.",
    tech: [
      "FastAPI",
      "React",
      "Ollama",
      "Qwen 2.5",
      "SQLite",
      "TailwindCSS",
    ],
    image: "/kredo-logo.png",
    githubLink: "https://github.com/Sandee004/lbridge",
    caseStudy: {
      overview:
        "Kredo is an offline, privacy-first pre-accounting engine designed to parse messy Nigerian bank statements, verify running balance math, and auto-classify transactions across standard Chart of Accounts elements. By pairing deterministic regex rules with a quantized Small Language Model (Qwen 2.5 Coder via Ollama) and strict accounting guardrails, it produces verified ledgers ready for instant import into Zoho Books, QuickBooks, or Xero without sensitive financial data ever leaving the local machine.",
      why: "Importing bank statements into accounting software routinely dumps hundreds of rows into an 'Uncategorized' pile, forcing accountants to manually identify messy narrations like POS transfers and stamp duties. At the same time, sending financial statements with payroll, balances, and customer identities to third-party cloud AI APIs violates NDPR and enterprise NDAs. Kredo solves both by running a verified classification pipeline 100% locally.",
      flowTitle: "How raw statements become clean accounting ledgers",
      flow: [
        {
          title: "Upload and parse",
          detail:
            "The user drops digital bank PDFs (such as Access Bank), Excel sheets, or CSVs. The parser extracts transaction dates, narrations, debits, credits, and reported balances.",
        },
        {
          title: "Verify running balance arithmetic",
          detail:
            "An arithmetic validator tests Opening + Credits - Debits == Closing row-by-row, instantly highlighting missing pages, clipped rows, or calculation discrepancies.",
        },
        {
          title: "Deduplicate with SHA-256",
          detail:
            "Each transaction is fingerprinted by date, amount, normalized narration, and balance to prevent duplicate entries when uploading overlapping statement cycles.",
        },
        {
          title: "Tier-1 deterministic rule matching",
          detail:
            "Known counterparties and recurring patterns (utilities, telecoms, bank fees, tax withholding) are matched against stored rules in 0ms with zero AI compute.",
        },
        {
          title: "Tier-2 local SLM inference",
          detail:
            "Ambiguous counterparties pass to a local Qwen 2.5 model via Ollama, using schema-constrained JSON decoding to guarantee structured category, confidence, and reasoning.",
        },
        {
          title: "Directional guardrail audit",
          detail:
            "Deterministic accounting checks enforce financial rules (e.g. income cannot be a debit; expenses cannot be a credit). Any contradiction is demoted to the review queue.",
        },
        {
          title: "Export verified books",
          detail:
            "Reconciled ledgers are exported as flat register CSVs, balanced double-entry manual journals, or multi-sheet Excel audit workbooks with dynamic SUMIFS formulas.",
        },
      ],
      diagram: [
        "  React 19 Frontend (Vite + TailwindCSS)",
        "  Statement Ingestion ── Math Verification Badges ── Review Queue ── 1-Click Export",
        "                                │",
        "                                │  REST / HttpOnly Cookie",
        "                                ▼",
        "  FastAPI Pre-Accounting Pipeline",
        "    ├─ PDF & Excel Parser  (pdfplumber / openpyxl)",
        "    ├─ Arithmetic Verifier (Opening + Credits - Debits == Closing)",
        "    ├─ Deduplication Engine (SHA-256 Row Fingerprints)",
        "    ├─ Tier 1: Deterministic Rules Engine (0ms Regex Matching)",
        "    ├─ Tier 2: Local SLM (Ollama / Qwen 2.5 Coder via Constrained JSON Schema)",
        "    └─ Direction-Aware Accounting Guardrails",
        "                                │",
        "                                ▼",
        "  Local SQLite Database & Exporter",
        "    ├─ Continuous Learning: Human Overrides ──► Learned Rules",
        "    └─ Clean Register CSV  │  Double-Entry Journals  │  Excel Audit (.xlsx)",
      ].join("\n"),
      decisions: [
        {
          title: "100% offline Small Language Model over cloud APIs",
          detail:
            "Bank statements contain sensitive corporate payroll, account numbers, and customer counterparty records. Piping raw banking records to cloud LLMs violates data sovereignty and NDPR compliance. Running a quantized 1.5B parameter model locally via Ollama keeps all data strictly on-device with zero API latency or token costs.",
        },
        {
          title: "A two-tier classification funnel for speed",
          detail:
            "Running language models across thousands of rows is computationally expensive and slow. Kredo filters statements through regex rules first, classifying common merchants and statutory fees in 0ms. Only unresolved rows fall through to the local SLM, achieving high throughput while saving CPU and battery.",
        },
        {
          title: "Schema-constrained JSON decoding",
          detail:
            "Small language models can drift or emit conversational noise. Ollama's schema-constrained grammar enforcement restricts the model's output token-by-token to valid JSON matching our exact schema: category enum, numeric confidence, and rationale string.",
        },
        {
          title: "Mathematical verification before classification",
          detail:
            "Standard accounting software imports corrupted statements without warning. Kredo checks the running balance math row-by-row before categorizing anything. If a page was omitted from a scan or an export dropped a line, the user is alerted to the exact row immediately.",
        },
        {
          title: "Direction-aware guardrails for 0.0% auto-accept errors",
          detail:
            "Financial categorization is constrained by accounting rules: a credit card outflow cannot be revenue, and a client retainer deposit cannot be an expense. A deterministic sanity check verifies classification direction before accepting, achieving 0.0% auto-accept errors in benchmark evaluations.",
        },
        {
          title: "Continuous few-shot learning from human review",
          detail:
            "When an accountant manually resolves an ambiguous row in the Review Queue, the decision is stored in SQLite. Future local SLM inferences inject these past human resolutions into the prompt context as few-shot examples, making the engine smarter with every statement processed.",
        },
      ],
    },
  },
  {
    title: "EventDek",
    category: "Event Discovery Webapp",
    description:
      "Find events across Nigerian cities by swiping through them like cards. Save one and its pass, QR code included, stays on your phone and works even with no signal at the venue. New events are collected automatically every six hours.",
    tech: [
      "React",
      "FastAPI",
      "PostgreSQL",
      "Framer Motion",
      "Playwright",
      "Grafana",
      "Prometheus",
    ],
    image: "/ticket.png",
    liveLink: "https://eventdek.onrender.com/",
    githubLink: "https://github.com/Sandee004/Eventdek",
    caseStudy: {
      overview:
        "EventDek helps people find events in Nigerian cities by swiping through them like a deck of cards. Swipe right and the event becomes a pass in your wallet, with its QR code, venue and calendar file saved on your phone. One tap then takes you to the organizer’s own page to register.",
      why: "Events in Lagos, Abuja and other states are scattered across Lu.ma, Tix.africa, Eventbrite and social media threads. EventDek pulls them into one feed you can browse state by state.",
      flowTitle: "What happens when you swipe right",
      flow: [
        {
          title: "The swipe is recorded",
          detail:
            "The app sends the swipe to the API and the card flies off screen straight away. The endpoint is built to answer in under 15 milliseconds.",
        },
        {
          title: "The event is frozen into a pass",
          detail:
            "The API saves the swipe and copies the event’s details into a snapshot attached to your pass.",
        },
        {
          title: "The pass is cached on your device",
          detail:
            "The QR code, venue details and calendar file are stored locally, so they still work with no signal inside an event hall.",
        },
        {
          title: "You register with the organizer",
          detail:
            "The app opens the official registration page on Eventbrite, Lu.ma or Tix. Payment and checkout stay with them.",
        },
      ],
      diagram: [
        "  React PWA (Vite + Workbox)",
        "  cached passes, offline QR codes, local .ics files",
        "              │",
        "              │  REST + JWT",
        "              ▼",
        "  FastAPI (async SQLAlchemy)",
        "    ├─ GET  /events/deck     exclusion query over the shared pool",
        "    ├─ POST /events/swipe    swipe row + immutable snapshot",
        "    └─ APScheduler, every 6h  Playwright + BeautifulSoup ingest",
        "              │",
        "              ▼",
        "  PostgreSQL on Supabase",
        "    └─ pg_cron, 03:00 UTC    purge expired listings",
      ].join("\n"),
      decisions: [
        {
          title: "One shared pool, a personal deck for everyone",
          detail:
            "Events are stored once per state. Each person’s deck is built on request by excluding the events they have already swiped on, so there is no stored deck per user. A composite unique index stops rapid double taps from creating duplicate swipe rows.",
        },
        {
          title: "Passes that cannot break",
          detail:
            "Saving an event copies its display details into the user’s own record. If an organizer edits or deletes the listing, or the nightly cleanup removes it, the pass in the wallet is untouched.",
        },
        {
          title: "Discovery without scraping checkout",
          detail:
            "Checkout pages sit behind bot protection such as Cloudflare Turnstile and captchas. Rather than fight that with browser bots, EventDek sends people to the official page and keeps its own job to discovery.",
        },
        {
          title: "Offline first by design",
          detail:
            "The wallet reads from device storage first and revalidates in the background when online. Offline, it shows a notice with the last sync time. QR codes render in the browser and calendar files are generated locally, so nothing needs the network.",
        },
        {
          title: "Housekeeping that runs itself",
          detail:
            "A scheduled job inside the database purges expired listings at 03:00 UTC every night, without touching saved passes. A background worker ingests new listings every six hours, maps venues to states and skips duplicates.",
        },
        {
          title: "One container, no CORS",
          detail:
            "The React app and the API ship as a single service on Render. FastAPI serves the API and the built frontend, so the browser never makes a cross-origin request.",
        },
      ],
    },
  },
  {
    title: "JOH",
    category: "Workforce & Verification Platform",
    description:
      "A digital trust and workforce marketplace bringing structure to Nigeria's informal sector. Connects clients with vetted artisans, verifies trade credentials on-site via dynamic QR codes, and streamlines equipment rentals.",
    tech: [
      "React",
      "TypeScript",
      "TailwindCSS",
      "Supabase",
      "QR Verification",
      "Vite",
    ],
    image: "/joh.jpeg",
    liveLink: "https://joh.com.ng",
    githubLink: "https://joh.com.ng",
    caseStudy: {
      overview:
        "JOH is a digital marketplace and workforce verification platform designed to bring structure, trust, and technology to Nigeria's informal sector. It empowers skilled artisans, technicians, and equipment fleet owners to offer their services with transparent pricing and scannable QR verification badges, while giving households and enterprises a dependable roster of thoroughly vetted professionals.",
      why: "The informal sector represents the backbone of trade and skilled craftsmanship in Nigeria, but transactions are hindered by trust deficits: clients gamble with unverified workers, and skilled tradespeople struggle to establish verified portable reputations. JOH eliminates this uncertainty by pairing structured skill categorization with on-site QR verification and equipment booking.",
      flowTitle: "How clients discover and verify trusted professionals",
      flow: [
        {
          title: "Search by trade & city",
          detail:
            "Clients filter by trade category, specialty skill, and city location with instant responsive directory querying.",
        },
        {
          title: "Inspect transparent rates & vetting",
          detail:
            "Profiles showcase verified credentials, trade specializations, peer review ratings, and transparent daily billing rates without hidden markups.",
        },
        {
          title: "On-site scannable QR verification",
          detail:
            "Clients scan the artisan's cryptographic QR badge directly on-site to cross-reference identity credentials and trade certification in seconds.",
        },
        {
          title: "Equipment & machinery booking",
          detail:
            "Contractors and farm managers can browse heavy machinery, tractors, and specialized equipment rosters with daily rental availability.",
        },
        {
          title: "Reputation & review history",
          detail:
            "Completed engagements build an immutable track record of customer ratings that stay attached to the professional's verifiable portfolio.",
        },
      ],
      diagram: [
        "  Client & Enterprise Webapp (React + TypeScript)",
        "  Dynamic Search ── Trade Filters ── QR Badge Verification",
        "                     │",
        "                     ▼",
        "  Client-Side QR Engine (Dynamic Verification Slugs)",
        "  Cryptographic URL verification for on-site visual audits",
        "                     │",
        "                     ▼",
        "  High-Availability Database & Storage (Supabase / PostgreSQL)",
        "  Vetted Artisans  │  Equipment Roster  │  City Hubs",
      ].join("\n"),
      decisions: [
        {
          title: "On-site cryptographic QR verification",
          detail:
            "To combat impersonation and fraud on work sites, each professional profile generates a dynamic, scannable verification badge that clients can audit instantly on their own devices.",
        },
        {
          title: "Two-sided service and equipment ecosystem",
          detail:
            "Decoupled skilled craftsmanship inquiries from heavy equipment and machinery rentals, creating purpose-built booking pipelines for both tradespeople and equipment fleets.",
        },
        {
          title: "Lightweight, low-latency mobile performance",
          detail:
            "Engineered for real-world field conditions where workers and site managers rely on mobile devices with variable network speeds, prioritizing instant initial load and clean responsive touch targets.",
        },
        {
          title: "Zero-friction direct connection",
          detail:
            "Removed unnecessary intermediary bottlenecks so verified clients can contact vetted artisans and equipment owners directly once identity credentials are confirmed.",
        },
      ],
    },
  },
  {
    title: "MiFi Desk",
    category: "Companion Dashboard",
    description:
      "A lightweight companion dashboard for Glo 4G pocket routers. Shows live battery percentage, who is currently connected, signal strength and data usage on a single screen instead of dealing with the slow, cluttered default web portal.",
    tech: [
      "React",
      "TypeScript",
      "TailwindCSS",
      "Vite",
      "CGI Telemetry",
    ],
    image: "/mifi-desk.png",
    liveLink: "https://mifi-desk.vercel.app/",
    githubLink: "https://github.com/Sandee004/mifi-desk",
    caseStudy: {
      overview:
        "MiFi Desk is a clean, personal companion dashboard built for Glo 4G MiFi routers. It polls the router's local endpoint to pull key telemetry — battery percentage, charging state, active connected devices, signal strength, and data usage — into a single, responsive interface.",
      why: "The default Glo router admin portal (192.168.7.1) is slow to load, cluttered, and outdated. Finding out simple things like how much battery is left or who is connected meant clicking through multiple clumsy pages. I wanted a fast, calm dashboard that shows the essentials at a glance without the bloat.",
      flowTitle: "How telemetry and modes work",
      flow: [
        {
          title: "Poll local telemetry",
          detail:
            "In live mode, the dashboard polls the router’s /xml_action.cgi endpoint every two seconds to fetch battery level, signal quality, uptime, and bandwidth counters.",
        },
        {
          title: "Decode device identities",
          detail:
            "The router returns connected device names in hex or UTF-16 byte strings. A decoder parses them into readable names (such as phones and laptops) and maps their local IP and MAC addresses.",
        },
        {
          title: "Track active devices & usage",
          detail:
            "The dashboard displays connected devices with live traffic meters, allowing devices to be renamed or organized with custom friendly labels saved locally.",
        },
        {
          title: "Quick Wi-Fi & SIM sharing",
          detail:
            "Generates an instant, scannable Wi-Fi QR code so guests can connect without typing passwords, along with one-tap copying of the MiFi SIM phone number for quick data top-ups.",
        },
        {
          title: "Demo mode for external visitors",
          detail:
            "Because the physical router only responds on its private local IP (192.168.7.1), an integrated Demo View simulates realistic live telemetry, device traffic, and network toggles so anyone without a Glo MiFi can fully test and explore the dashboard.",
        },
      ],
      diagram: [
        "  MiFi Desk Dashboard (React + TypeScript + Vite)",
        "  Live telemetry cards, connected device roster, Wi-Fi QR sharing",
        "                 │",
        "                 ├── [Live Mode] ──► GET /xml_action.cgi (192.168.7.1)",
        "                 │                    ├─ Status: battery, signal, rx/tx speed",
        "                 │                    ├─ Devices: hex-encoded names & MACs",
        "                 │                    └─ Homepage/SIM: phone number, IMEI",
        "                 │",
        "                 └── [Demo Mode] ──► MockRouterClient (In-memory simulation)",
        "                                      ├─ Realistic live traffic fluctuations",
        "                                      ├─ Device join/leave simulations",
        "                                      └─ Low battery & weak signal toggles",
      ].join("\n"),
      decisions: [
        {
          title: "Demo View for visitors without the router",
          detail:
            "The physical Glo MiFi only answers requests when a device is connected to its local Wi-Fi at 192.168.7.1. To let anyone view and test the project without owning the hardware, I built an interactive Demo View that simulates live telemetry, device connections, and toggleable battery/signal states.",
        },
        {
          title: "Decoding raw router hex strings",
          detail:
            "The router firmware formats connected SSIDs and client hostnames into raw UTF-16BE hex strings (such as 004d0069... for Mines) or space-separated hex bytes. A universal decoder converts them on the fly into clean, human-readable device names.",
        },
        {
          title: "Local-first persistence for custom names",
          detail:
            "Pocket routers don't allow renaming clients on the firmware itself. Friendly device nicknames (like personal laptops vs. phones) and saved Wi-Fi credentials are stored in localStorage so they persist across sessions without requiring a backend database.",
        },
        {
          title: "Lightweight polling over heavy frameworks",
          detail:
            "Rather than adding complex server infrastructure, the dashboard runs entirely client-side. It polls the router's CGI endpoint directly with clean interval polling and low overhead, keeping the dashboard snappy and battery-friendly on laptops.",
        },
      ],
    },
  },
  // {
  //   title: "DCraftHouse",
  //   category: "Online shop",
  //   description:
  //     "An online shop with a website, a mobile app and an admin panel for managing products. Shoppers can browse and fill a cart without an account, and only sign in at checkout.",
  //   tech: ["FastAPI", "React Native", "Cloudinary", "Paystack"],
  //   image: "/dcrafthouse.jpg",
  //   liveLink: "https://github.com/Sandee004/DCraft-UserView",
  //   githubLink: "https://github.com/Sandee004/DCraft-UserView",
  //   caseStudy: {
  //     overview:
  //       "DCraftHouse is a shopping app where people can browse the whole catalogue before they ever create an account. Sign-in only appears when they are ready to buy. It comes with a web storefront, a companion mobile app and an admin panel for managing the shop.",
  //     why: "The goal was minimal signup friction: keep the account step for the moment someone is ready to buy, not the moment they arrive.",
  //     flowTitle: "From browsing to a paid order",
  //     flow: [
  //       {
  //         title: "Browse freely",
  //         detail:
  //           "Product images, descriptions and prices are open to everyone, with no account needed.",
  //       },
  //       {
  //         title: "Build a cart",
  //         detail:
  //           "Add items, change quantities or remove them. The cart responds instantly.",
  //       },
  //       {
  //         title: "Check availability",
  //         detail:
  //           "Checkout only goes ahead if each product is still available.",
  //       },
  //       {
  //         title: "Sign in at the last step",
  //         detail:
  //           "New and returning customers sign up or sign in only once they choose to check out.",
  //       },
  //       {
  //         title: "Pay with Paystack",
  //         detail:
  //           "Payment runs through Paystack, so card details never touch the app’s own servers.",
  //       },
  //       {
  //         title: "Come back to it",
  //         detail:
  //           "A profile screen keeps personal details and order history in one place.",
  //       },
  //     ],
  //     decisions: [
  //       {
  //         title: "The account wall sits at the end",
  //         detail:
  //           "Nothing before checkout requires an account. Guests can look around, fill a cart and only meet sign-in at the moment it is actually needed.",
  //       },
  //       {
  //         title: "Availability is verified at checkout",
  //         detail:
  //           "A product can sell out while someone is still browsing. Checking at checkout means a customer does not pay for something that is gone.",
  //       },
  //       {
  //         title: "Optimistic cart updates",
  //         detail:
  //           "The cart updates on screen immediately and reconciles with the server afterwards, so adding and removing items never feels like waiting.",
  //       },
  //       {
  //         title: "Payments handled by Paystack",
  //         detail:
  //           "Using a hosted payment gateway keeps sensitive card handling out of the app and gives customers a payment flow they already recognise.",
  //       },
  //       {
  //         title: "A separate admin panel",
  //         detail:
  //           "The shop owner manages the catalogue from an admin panel, with product images handled through Cloudinary.",
  //       },
  //     ],
  //   },
  // },
  // {
  //   title: "Ignite",
  //   category: "Developer tool",
  //   description:
  //     "Sets up a new computer for coding with one click. Pick your tools and watch them install live on Mac, Windows or Linux, instead of spending hours downloading each one by hand.",
  //   tech: ["Python", "CLI Tooling", "Redis", "Shell Scripting"],
  //   image: "/ignite.jpg",
  //   liveLink: "https://github.com/Sandee004/Ignite",
  //   githubLink: "https://github.com/Sandee004/Ignite",
  //   caseStudy: {
  //     overview:
  //       "Ignite sets up a new development machine. You pick your tools, press one button and watch each install happen live, instead of visiting twenty websites. It detects the operating system and uses Homebrew on macOS, Winget on Windows or APT on Linux.",
  //     why: "I built it after getting a new MacBook and losing hours to downloads, drag-and-drop installers and Homebrew errors I did not yet understand. The tools I had seen were terminal-only scripts, so I wanted something friendly for beginners that also showed exactly what was happening.",
  //     flowTitle: "From click to installed",
  //     flow: [
  //       {
  //         title: "Choose apps",
  //         detail: "Pick from the grid or type any app name, such as Blender.",
  //       },
  //       {
  //         title: "Send the list",
  //         detail:
  //           "The frontend posts the selection to the /install endpoint.",
  //       },
  //       {
  //         title: "Create a job",
  //         detail:
  //           "The backend creates a job ID and saves its initial state in Redis.",
  //       },
  //       {
  //         title: "Install in the background",
  //         detail:
  //           "A background thread detects the OS and runs the right commands, such as brew install or winget install.",
  //       },
  //       {
  //         title: "Report progress",
  //         detail: "The frontend polls the /progress endpoint every second.",
  //       },
  //       {
  //         title: "Show the result",
  //         detail:
  //           "Each app’s icon turns green when it succeeds, or red with the reason when it fails.",
  //       },
  //     ],
  //     diagram: [
  //       "  React dashboard ── POST /install ──► FastAPI ── job state ──► Redis",
  //       "        ▲                                │                       ▲",
  //       "        │                                ▼                       │",
  //       "        └──── poll /progress ──── background thread ────────────┘",
  //       "                                         │",
  //       "                              brew  |  winget  |  apt",
  //     ].join("\n"),
  //     decisions: [
  //       {
  //         title: "Job state lives in Redis",
  //         detail:
  //           "Progress is stored in Redis rather than in the web process, so the API stays stateless and any request can read the latest status.",
  //       },
  //       {
  //         title: "Threads keep the interface responsive",
  //         detail:
  //           "Installs run in background threads, so the API can keep answering progress requests while packages download.",
  //       },
  //       {
  //         title: "Smart app resolution",
  //         detail:
  //           "The same app has different package names on different systems. Ignite resolves Chrome to google-chrome or google-chrome-stable depending on the OS, and accepts any app your package manager supports.",
  //       },
  //       {
  //         title: "Self-healing installs",
  //         detail:
  //           "If an app is a phantom install, with broken links left behind, Ignite detects it and tries a forced repair.",
  //       },
  //     ],
  //   },
  // },
  {
    title: "Crossfade",
    category: "Playlist Conversion Engine",
    description:
      "Converts public Spotify playlist links and music recap screenshots (Spotify Wrapped, Apple Music Replay, IG Stories) into playable YouTube Music playlists without forced sign-ups. Parses Spotify embeds directly, extracts tracks via Vision AI with local browser OCR fallback, and scores YouTube candidates to keep studio tracks over covers or live rips.",
    tech: [
      "React",
      "TypeScript",
      "FastAPI",
      "SQLite",
      "yt-dlp",
      "Tesseract.js",
    ],
    image: "/crossfade.jpg",
    liveLink: "https://crossfade-bay.vercel.app/",
    githubLink: "https://github.com/Sandee004/crossfade",
    caseStudy: {
      overview:
        "Crossfade turns public Spotify playlist links and music recap screenshots (Spotify Wrapped, Apple Music Replay, IG Stories) into playable YouTube and YouTube Music playlists with zero forced sign-up. You paste a link or drop up to four screenshots, edit the extracted tracklist, watch tracks match live over Server-Sent Events, and either open instant Guest queue links or connect Google OAuth to save directly to your YouTube Music library.",
      why: "Every Wrapped season, people share recap cards and top-song screenshots across social feeds, while Spotify's developer API requires Premium eligibility just to configure an app. Crossfade removes both bottlenecks so anyone can turn shared Spotify links or recap screenshots straight into a playable YouTube Music playlist.",
      flowTitle: "How links and screenshots become playlists",
      flow: [
        {
          title: "Ingest a link or recap screenshots",
          detail:
            "Paste a public Spotify playlist URL (parsed directly from Spotify's embed __NEXT_DATA__ payload with no API key) or upload, drag, or Cmd+V paste up to 4 recap screenshots.",
        },
        {
          title: "Extract and edit the tracklist",
          detail:
            "Screenshots are resized to at most 1024px wide and sent through a Vision AI fallback chain (Gemini, OpenRouter, Groq, Cloudflare Workers AI), automatically falling back to local browser OCR via Tesseract.js if rate-limited or unavailable. Tracks can be edited, added, or removed before starting.",
        },
        {
          title: "Search and score YouTube candidates",
          detail:
            "A background worker checks the local SQLite track cache first, then queries YouTube metadata via yt-dlp without downloading audio. Candidates are deterministically scored on title similarity, artist match, duration proximity, and Topic/Official Audio signals while penalizing live, cover, remix, slowed, sped-up, and karaoke uploads.",
        },
        {
          title: "Stream live matches and swap unsure picks",
          detail:
            "Progress streams live via Server-Sent Events to a circular match ring. Any track scoring below the 0.75 confidence threshold is flagged for review so you can swap from the top 3 candidates in one click, updating the cache for future runs.",
        },
        {
          title: "Play immediately or save to YouTube Music",
          detail:
            "Guest Mode splits matched tracks into 50-song chunks and resolves them into playable YouTube Music queue links, while connecting Google OAuth 2.0 saves the full playlist straight to your YouTube Music library.",
        },
      ],
      decisions: [
        {
          title: "Spotify embed parsing over Spotify OAuth",
          detail:
            "Spotify's developer platform requires Premium eligibility and OAuth credentials to read playlists through its API. Parsing Spotify's public embed page (__NEXT_DATA__) extracts playlist titles, cover art, artists, and exact track durations with zero API keys or user logins.",
        },
        {
          title: "Multi-provider Vision AI chain with local OCR fallback",
          detail:
            "Screenshot extraction runs through a server-side fallback chain (Gemini -> OpenRouter -> Groq -> Cloudflare Workers AI) with SHA-256 SQLite image caching and a 5-scans-per-hour per-IP limit. When the cap is reached or providers fail, the frontend switches seamlessly to in-browser Tesseract.js OCR with luminance inversion for dark-mode Wrapped cards.",
        },
        {
          title: "Mode-aware deterministic scoring with noise penalties",
          detail:
            "For Spotify links, scoring weights Title (0.40), Artist (0.30), Duration proximity (0.20), and Topic/Official channel signals (0.10). Because screenshots lack track lengths, screenshot mode redistributes that weight into Title (0.50) and Artist (0.40). Keywords like karaoke, slowed, sped up, cover, remix, instrumental, and live are penalized unless present in the source title.",
        },
        {
          title: "Incremental SQLite persistence and resumable SSE jobs",
          detail:
            "Each matched track is committed to SQLite incrementally rather than held only in memory, and verified matches populate a reusable artist::title cache. If a stream disconnects or a run stops early, /api/convert/{job_id}/resume continues from the next pending track.",
        },
        {
          title: "Resolving playable YouTube Music queues for Guest Mode",
          detail:
            "music.youtube.com ignores raw /watch_videos?video_ids=... links that work on standard YouTube. Crossfade batches guest links at 50 tracks per chunk and resolves YouTube's 303 redirect server-side into real music.youtube.com/watch?v=...&list=... queue URLs so guests can hit play immediately.",
        },
      ],
    },
  },
];
