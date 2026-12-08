// Marketing content, taken from the HamroHostel pitch report.
export const GROUPS = [
  ["all", "All 15 features"],
  ["ops", "Everyday operations"],
  ["insight", "Insight and intelligence"],
  ["growth", "Community and growth"],
];

export const STATUS = { live: "Available", core: "Core", next: "Next", planned: "Planned" };

export const FEATURES = [
  { group: "insight", status: "next", icon: "sparkles", title: "HamroHostel Intelligence",
    text: "Ask questions in plain language and get answers from your own hostel data, with links to the records behind them.",
    fns: ["Questions on collections, dues, expenses and occupancy", "Monthly summaries and period comparisons", "Complaint and maintenance trend summaries", "Report drafting and explanations of unusual changes", "Suggested actions with links to source records", "Role-aware answers with an audit log of AI use"] },
  { group: "insight", status: "planned", icon: "trend", title: "Occupancy and bed prediction",
    text: "Forecast vacancies and demand over 30, 60 and 90 days, so you can plan admissions before beds sit empty.",
    fns: ["Expected departures and contract end dates", "Seasonal demand around college calendars", "Forecasts by branch, room type and price band", "Confidence ranges and stated assumptions", "Alerts when projected vacancies pass a threshold"] },
  { group: "ops", status: "live", icon: "meal", title: "Meal confirmation and food waste prevention",
    text: "Residents confirm meals by a cutoff, and the cook prepares for the real headcount.",
    fns: ["Breakfast, lunch and dinner confirmation with opt-out", "Dietary preferences and allergy notes, with consent", "Kitchen headcount dashboard", "Ingredient and grocery estimates", "Food cost per meal and wastage records"] },
  { group: "ops", status: "live", icon: "users", title: "Complete resident lifecycle",
    text: "One record from first enquiry through admission, stay, transfer and departure, with nothing re-entered.",
    fns: ["Enquiry CRM and follow-up reminders", "Visit scheduling and application tracking", "Document collection and verification status", "Bed reservation and admission approval", "Digital agreement and move-in checklist", "Room transfer, extension, settlement and exit clearance"] },
  { group: "ops", status: "next", icon: "shield", title: "Digital inspection and quality score",
    text: "Digitise inspections of rooms, bathrooms, kitchens and safety equipment, and follow every issue to closure.",
    fns: ["Scheduled inspections and checklists", "Photo evidence and notes", "Severity, corrective actions and reinspection", "Internal quality trends by building and area"] },
  { group: "ops", status: "live", icon: "box", title: "Maintenance and asset lifecycle",
    text: "Track assets from purchase to replacement and catch breakdowns before they happen.",
    fns: ["Asset register with QR labels", "Purchase, warranty and invoice records", "Preventive maintenance schedules", "Repair tickets and technician assignment", "Repair cost and downtime history"] },
  { group: "ops", status: "live", icon: "wallet", title: "Resident wallet and expense ledger",
    text: "A clear statement of payments, credits, deposits, charges and refunds for every resident.",
    fns: ["Rent invoices and payment records", "Security deposit and advance balance", "Approved charges, discounts, credits and refunds", "Downloadable statements", "Payment dispute and correction workflow"] },
  { group: "ops", status: "live", icon: "door", title: "Visitor and leave management",
    text: "Register visitors, approve leave and know who is expected back, without extra surveillance.",
    fns: ["Visitor check-in and check-out", "QR visitor pass where appropriate", "Leave requests with guardian approval rules", "Expected return time and overdue alerts", "Warden review and incident history"] },
  { group: "insight", status: "next", icon: "trend", title: "Profitability and cost intelligence",
    text: "See performance beyond cash collected, including the cost drivers behind your surplus.",
    fns: ["Revenue and expense categories", "Food cost per resident and meal", "Utility, staff and maintenance cost trends", "Branch and room-type contribution", "Budget versus actual and cash-flow forecasts"] },
  { group: "growth", status: "planned", icon: "store", title: "Hostel marketplace with verified availability",
    text: "Let students find your beds, with availability that stays in sync with your room inventory.",
    fns: ["Search by college, location and budget", "Filters for room type and facilities", "Live or recently verified availability", "Enquiry, visit scheduling and booking", "Reviews, favourites and cancellation rules"] },
  { group: "growth", status: "planned", icon: "heart", title: "Resident wellbeing and support centre",
    text: "A confidential channel for residents to ask for help or raise sensitive concerns.",
    fns: ["Private support requests", "Anonymous feedback where feasible", "Restricted case access and escalation", "Counselling and emergency referral information", "Resident satisfaction surveys"] },
  { group: "insight", status: "planned", icon: "zap", title: "Utility and electricity management",
    text: "Spot unusual electricity and water use early and keep utility costs under control.",
    fns: ["Manual meter readings", "Monthly consumption and cost trends", "Abnormal usage alerts", "Branch comparisons and budget estimates"] },
  { group: "growth", status: "planned", icon: "wrench", title: "Hostel services marketplace",
    text: "Find and manage laundry, repair and supply providers from the same place you run the hostel.",
    fns: ["Laundry, cleaning, plumbing and electrical services", "Water delivery, pest control and suppliers", "Provider verification and ratings", "Quote, assignment and completion records"] },
  { group: "ops", status: "next", icon: "offline", title: "Offline-first warden app",
    text: "Keep attendance and visitor records moving through internet outages and sync safely afterwards.",
    fns: ["Attendance and visitor records offline", "Offline resident directory with limited scope", "Visible sync queue and status", "Duplicate prevention and conflict handling", "Remote session revocation"] },
  { group: "growth", status: "planned", icon: "chat", title: "HamroHostel Smart Community",
    text: "A moderated space for announcements, events and shared facility booking.",
    fns: ["Announcements and events", "Study groups and activity notices", "Lost-and-found board and polls", "Shared study-room and facility booking", "Community rules and moderation"] },
];

export const TRUST = [
  ["smartphone", "Mobile-first", "Built for wardens, cooks and residents on a phone."],
  ["lock", "Private by design", "Each hostel’s data is kept separate."],
  ["wallet", "Made for Nepal", "NPR pricing and local payment workflows."],
  ["check", "Free to start", "The Starter plan costs nothing."],
];

export const COMPARE = [
  ["Hostel owners", "Vacancies found late, an unclear cash position, and costs that rise unseen.", "One live view of occupancy, dues, expenses and operations."],
  ["Wardens and managers", "Manual attendance, visitor and leave registers, with complaints lost in chat.", "Mobile-first workflows, approval rules and shift handover."],
  ["Accountants", "Cash and digital payments reconciled by hand, with corrections that overwrite history.", "Invoices, deposits, refunds and an auditable ledger with reversal entries."],
  ["Cooks and kitchen staff", "Cooking for an unknown headcount, with leftovers wasted.", "Meal confirmation, a headcount dashboard and wastage records."],
  ["Residents", "Unclear dues and receipts, and slow complaint handling.", "Transparent statements, simple requests and meal choices."],
  ["Guardians", "Little visibility of payments or safety events.", "Permission-based access to linked-resident information and notices."],
];

export const ROLES = [
  ["shield", "Platform super admin", "Organisations, plans and verification across the platform."],
  ["building", "Hostel owner", "Branches, staff access, finances and reports."],
  ["users", "Hostel manager", "Resident workflows, rooms and staff coordination."],
  ["clipboard", "Warden", "Attendance, visitors, leave and safety."],
  ["receipt", "Accountant", "Invoices, payments, refunds and the ledger."],
  ["meal", "Cook and kitchen staff", "Menus, meal counts, stock and wastage."],
  ["bed", "Resident", "Own room, dues, meals, requests and notices."],
  ["heart", "Parent or guardian", "Linked-resident information only, with consent."],
  ["wrench", "Maintenance staff", "Assigned work orders and completion records."],
  ["search", "Hostel seeker", "Public listings, enquiries, visits and bookings."],
];

export const PLANS = [
  { name: "Starter", price: "Free", for: "A small hostel testing the product", items: ["Limited residents", "One branch", "Core resident and room records"] },
  { name: "Basic", price: "NPR 799", for: "Small hostels", items: ["Up to 30 residents", "Billing", "Basic reports", "Limited staff accounts"] },
  { name: "Growth", price: "NPR 1,499", for: "Growing hostels", items: ["Up to 75 residents", "Food, attendance and complaints", "Expanded reports"] },
  { name: "Professional", price: "NPR 2,499", for: "Larger hostels", items: ["Up to 150 residents", "Advanced analytics and automation", "More staff accounts"] },
  { name: "Enterprise", price: "Custom", for: "Hostel groups and chains", items: ["Multiple branches", "Custom roles", "Integrations", "Migration and SLA options"] },
];

export const PRINCIPLES = [
  "Emergency alerts and a resident’s own transaction history are never behind a paywall.",
  "Plan limits are shown before you reach them.",
  "You can export your data and cancel fairly.",
  "No surprise fees. Gateway and marketplace charges are explained up front.",
];

export const SECURITY = [
  ["building", "Tenant isolation", "Every record belongs to one hostel organisation and is checked on every request."],
  ["lock", "Least-privilege access", "Roles are enforced on the server, not just by hiding a button."],
  ["clipboard", "Audit trail", "Financial and sensitive actions are logged. Corrections are reversals, never overwrites."],
  ["shield", "Protected documents", "Identity documents stay private and open only through short-lived, authorised links."],
  ["users", "Consent-based sharing", "Guardians see only the residents they are linked to."],
  ["sparkles", "Careful AI", "The assistant sees only what you may see, and asks before it changes anything."],
];

export const PHASES = [
  ["Core HMS", "Months 1 to 2", "Setup, residents, rooms and beds, admission, billing, payments and dashboards."],
  ["Operations", "Months 3 to 4", "Resident and guardian apps, attendance, visitors, leave, food, complaints and maintenance."],
  ["Intelligence", "Months 5 to 6", "AI assistant, profitability, meal planning, inspections, assets and the offline warden app."],
  ["Expansion", "Months 7 to 9", "Marketplace, booking, utilities, services, occupancy prediction and community."],
];

export const FAQ = [
  ["Is HamroHostel free to start?", "Yes. The Starter plan is free for a small hostel with one branch. You can move to a paid plan when you outgrow its limits, and we show those limits before you reach them."],
  ["Will it work when the internet drops?", "An offline-first warden app is on the roadmap. It lets wardens record attendance and visitors during an outage and syncs safely when the connection returns."],
  ["Who can see my residents’ information?", "Only people you give access to, and only what their role needs. Each hostel’s data is kept separate, and guardians see only the residents they are linked to."],
  ["How does the AI assistant use my data?", "It answers only from data the signed-in person is allowed to see, shows the records behind its answers, and asks for confirmation before sending messages or changing records."],
  ["Can I export my data or leave?", "Yes. Data export and a fair cancellation process are part of every plan."],
  ["How is rent recorded?", "Invoices, payments, deposits and refunds are kept in a ledger. If something is wrong, a reversal entry is added, so the history stays traceable."],
];
