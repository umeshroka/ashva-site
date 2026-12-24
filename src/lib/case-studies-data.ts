// Single source of truth for the case studies — used by the homepage "Our
// work" section, the /case-studies index, the case-study pages and the
// sitemap. The wording and every figure here were approved by the clients;
// don't edit, round or add figures without their sign-off.
export interface CaseStudyStat {
  value: string;
  label: string;
}

export interface CaseStudyItem {
  lead?: string;
  text: string;
}

export type CaseStudyBlock =
  | ({ type: "paragraph" } & CaseStudyItem)
  | { type: "list"; items: CaseStudyItem[] };

export interface CaseStudySection {
  title: string;
  statement?: string;
  blocks: CaseStudyBlock[];
}

export interface CaseStudy {
  slug: string;
  name: string;
  industry: string;
  city: string;
  seoTitle: string;
  seoDescription: string;
  card: { summary: string; stat: CaseStudyStat };
  headline: string;
  intro: string;
  stats: CaseStudyStat[];
  sections: CaseStudySection[];
  ctaLead: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "nawakij-aluminium-glass",
    name: "Nawakij Aluminium & Glass",
    industry: "Construction",
    city: "Bangkok",
    seoTitle: "Nawakij Aluminium & Glass case study",
    seoDescription:
      "How Ashva built an ERP from scratch on Odoo for a Bangkok facade fabricator, and cut procure-to-pay time by at least half.",
    card: {
      summary: "From Excel and a failed ERP to procure-to-pay, end to end.",
      stat: { value: "50%", label: "less time on procure-to-pay" },
    },
    headline:
      "No system. A failed ERP. And THB 216 million of stock nobody could see.",
    intro:
      "A facade fabricator turning over about S$23 million ran on Excel and an outsourced ledger. We built them an ERP from scratch. And we built it right.",
    stats: [
      { value: "S$23m", label: "revenue (2022)" },
      { value: "50–100", label: "staff" },
      {
        value: "~50,000",
        label: "purchase orders through Odoo in two years",
      },
      { value: "50%+", label: "less time on procure-to-pay" },
    ],
    sections: [
      {
        title: "The business",
        blocks: [
          {
            type: "paragraph",
            text: "Nawakij designs, fabricates and installs the glass facades with aluminium frames that wrap hospitals, shopping malls and hotels across Bangkok. It works for the main contractors and subcontractors who build them.",
          },
          {
            type: "paragraph",
            text: "It is a bespoke engineering firm inside one of the stiffest industries there is. Many projects run at once. Nothing is standard.",
          },
        ],
      },
      {
        title: "The problem",
        statement:
          "Spreadsheets, an outsourced ledger, and no single source of truth.",
        blocks: [
          {
            type: "paragraph",
            text: "Invoices and purchase orders were built from scratch in Excel. Stock lived in spreadsheets and assorted software. The team issued documents, collected and paid, then sent everything to an external accountant who posted every entry and closed every month.",
          },
          {
            type: "paragraph",
            text: "Through an auditor’s eyes, one number stood out. At the end of 2022, inventory was about THB 216 million: 57% of total assets. More than half the balance sheet sat in stock no system could track. On a net margin under 2%, every leak goes straight to the bottom line.",
          },
          {
            type: "paragraph",
            text: "They had tried before. A Microsoft Dynamics project started in early 2022 and was abandoned within a year. The team was new to ERP. The implementer left when the work got hard.",
          },
        ],
      },
      {
        title: "Why it was hard",
        statement: "Bespoke work, in a complicated industry.",
        blocks: [
          {
            type: "list",
            items: [
              {
                lead: "No standard products.",
                text: "Every project has its own materials, specifications and bill of materials.",
              },
              {
                lead: "Contractors set the rules.",
                text: "Large main contractors dictate billing terms, so processes have to bend.",
              },
              {
                lead: "Construction finance.",
                text: "Progress billing, advances, retentions, withholding tax, input and output VAT.",
              },
              {
                lead: "Thai tax on contract work.",
                text: "VAT is due when payment is received. Every billing needs two documents: an invoice when you bill, and a tax invoice dated the day you are paid.",
              },
              {
                lead: "People.",
                text: "After one failed project, resistance was real. So were the politics.",
              },
            ],
          },
        ],
      },
      {
        title: "What we did",
        statement: "Education first. Configuration second.",
        blocks: [
          {
            type: "paragraph",
            text: "We started in June 2023 by teaching the team how an ERP connects the business: why a purchase moves stock, why production consumes materials, how it all reaches the accounts.",
          },
          {
            type: "paragraph",
            text: "Then we built a complete ERP from scratch on Odoo Community, with a large set of custom modules: sales, invoicing, projects, purchasing, bills, inventory, manufacturing, accounting and Thai tax. Where a process did not make sense, we changed it rather than copying it into software. The owner’s backing and internal champions in each team carried it through.",
          },
          {
            type: "paragraph",
            text: "Umesh led the project, managing a team of three: one consultant and two software engineers.",
          },
        ],
      },
      {
        title: "What it took",
        statement: "The detail is the job.",
        blocks: [
          {
            type: "list",
            items: [
              {
                lead: "Buying by density × volume.",
                text: "Aluminium and glass are priced that way, so we built new units of measure and cost calculations.",
              },
              {
                lead: "Exceptions on exceptions.",
                text: "One supplier can be a material supplier and a subcontractor on the same purchase order. The system handles both.",
              },
              {
                lead: "Retentions and advances on both sides,",
                text: "for customers and suppliers.",
              },
              {
                lead: "Bespoke, made repeatable.",
                text: "One standard way to set up each project’s materials, bills of materials, specifications and variants.",
              },
              {
                lead: "Thai tax, built in.",
                text: "VAT, withholding tax and statutory forms such as PND 53. Thai-language tax invoices, receipts and purchase orders. Progress billing. The payment-date tax invoice.",
              },
              {
                lead: "Every document from the system:",
                text: "purchase orders, tax invoices, receipts, delivery notes, picking lists, manufacturing orders.",
              },
              {
                lead: "True project costing.",
                text: "Work centres allocate production cost on top of materials. Project-based accounting slices every report by project.",
              },
              {
                lead: "Flexibility for the floor.",
                text: "Split and combine purchase orders and manufacturing orders.",
              },
              {
                lead: "Controls from day one.",
                text: "Approval limits by amount and by level. Permissions on who can change what.",
              },
              {
                lead: "Reports and dashboards",
                text: "built around how management actually reviews the business.",
              },
            ],
          },
        ],
      },
      {
        title: "What changed",
        statement: "Procure-to-pay, end to end.",
        blocks: [
          {
            type: "paragraph",
            text: "By June 2025, procure-to-pay and accounting were live.",
          },
          {
            type: "list",
            items: [
              {
                lead: "One flow:",
                text: "purchase order, approval, vendor bill with the right tax treatment, payment. Around 50,000 purchase orders in two years.",
              },
              {
                lead: "At least 50% less time",
                text: "on purchase orders, payments, tax forms and month-end tax reporting. Enter once. Print. No more rebuilding spreadsheets.",
              },
              {
                lead: "Books that build themselves.",
                text: "Journal entries, P&L, balance sheet and cash flow are automatic. The external accountants now review in the system instead of rebuilding from paper.",
              },
              {
                lead: "About 30 daily users",
                text: "across accounting, finance, procurement, sales, inventory and manufacturing.",
              },
            ],
          },
        ],
      },
      {
        title: "Where it stands",
        statement: "The system works. Now it is habits.",
        blocks: [
          {
            type: "paragraph",
            text: "Inventory is fully set up: locations, rules, stock flows. Custom sales billing is built. What remains is adoption: the warehouse team trained and using it, sales billing run through the system every time. When that happens, Nawakij will see its stock in real time.",
          },
          {
            type: "paragraph",
            text: "An ERP project is mostly a people project. Software can be configured. Habits take longer.",
          },
        ],
      },
    ],
    ctaLead: "Running on spreadsheets? Survived a failed ERP?",
  },
  {
    slug: "stolen-stores",
    name: "Stolen Stores",
    industry: "Fashion & e-commerce",
    city: "Bangkok",
    seoTitle: "Stolen Stores case study",
    seoDescription:
      "How Ashva helped a growing Bangkok fashion brand choose the right ERP, then built it end to end on Odoo.",
    card: {
      summary: "From spreadsheets everywhere to one system, chosen to fit.",
      stat: { value: "Live", label: "P&L, balance sheet and stock" },
    },
    headline: "The right system for the business. Not the other way round.",
    intro:
      "A growing womenswear brand that designs, makes and sells its own clothes was running on spreadsheets, slides and documents. We chose the system to fit them. Then we built it end to end.",
    stats: [
      { value: "~20", label: "staff" },
      { value: "US$1–2m", label: "revenue" },
      { value: "3", label: "ERPs compared" },
      { value: "2023", label: "Fully live" },
    ],
    sections: [
      {
        title: "The business",
        blocks: [
          {
            type: "paragraph",
            text: "Stolen Stores designs its collections, buys the fabric, makes every garment in house and sells them, mainly online through Shopify and now through a showroom in Bangkok.",
          },
          {
            type: "paragraph",
            text: "That is a whole supply chain run by about 20 people.",
          },
        ],
      },
      {
        title: "The problem",
        statement: "Everything, everywhere.",
        blocks: [
          {
            type: "paragraph",
            text: "The business was growing faster than its tools. Stock, production, orders and costs were tracked in spreadsheets, presentations and documents, each kept by someone different. Stock sat everywhere, with no record of where.",
          },
          {
            type: "paragraph",
            text: "The founders knew they needed an ERP. They had never used one, and had no way to judge which was right.",
          },
        ],
      },
      {
        title: "What we did",
        blocks: [
          {
            type: "paragraph",
            lead: "Step 1: choose the system, not a favourite.",
            text: "We started technology-neutral. We mapped how the business works, from design and fabric to production and online sales, then tested the leading options against it: NetSuite, SAP Business One and Odoo. Odoo fit a small, fast-moving brand that makes what it sells.",
          },
          {
            type: "paragraph",
            lead: "Step 2: teach before we build.",
            text: "A sale reduces stock. Production consumes fabric. Everything reaches the accounts. We made sure the team understood the connections before we configured anything.",
          },
          {
            type: "paragraph",
            lead: "Step 3: build the whole business in.",
            text: "Sales, inventory, manufacturing, purchasing, invoicing and accounting, end to end. Started in 2021. Fully live in 2023.",
          },
        ],
      },
      {
        title: "What changed",
        statement: "One system. One version of the truth.",
        blocks: [
          {
            type: "list",
            items: [
              {
                lead: "Live visibility.",
                text: "Dashboards and reports, including P&L and balance sheet, show how the business is doing now, not weeks later.",
              },
              {
                lead: "Stock you can find.",
                text: "Every item has a location. Check the system, go straight to it.",
              },
              {
                lead: "Fewer costly mistakes.",
                text: "Dead stock, stock errors and overselling online are now at a minimum.",
              },
            ],
          },
          {
            type: "paragraph",
            text: "A young e-commerce team adapts fast. They were open to change, and it showed.",
          },
        ],
      },
      {
        title: "The lesson",
        statement: "Fit first.",
        blocks: [
          {
            type: "paragraph",
            text: "A small team with no ERP experience does not need the most powerful software. It needs the one that matches how it works, and someone to teach it how to use it.",
          },
        ],
      },
    ],
    ctaLead:
      "Outgrowing spreadsheets? Not sure which system is right? Start with the process.",
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
