export type ServiceGuide = {
  /** What moves the price up or down. May contain [links](/path). */
  cost: string[];
  /** How the work runs, in order. */
  steps: { title: string; text: string }[];
  /** Extra questions, shown after the main ones in services.ts. */
  faqs: { question: string; answer: string }[];
};

/** Cost, process and buying questions for each service page. */
export const serviceGuides: Record<string, ServiceGuide> = {
  "custom-software-development": {
    cost: [
      "The price depends mainly on how many user roles, screens and business rules the system has, how many other tools it connects to, and how much old data must be moved.",
      "The best way to control the budget is to build the part that saves the most time first. Our guide to [custom software development cost](/blog/custom-software-development-cost) explains each factor.",
    ],
    steps: [
      { title: "Map the workflow", text: "We talk to the people who do the work and write down what the software must do." },
      { title: "Agree the first release", text: "You get a scope, timeline and estimate for the smallest version that is useful." },
      { title: "Build in short cycles", text: "You see working software regularly and can change priorities as you learn." },
      { title: "Launch and improve", text: "We move your data, train your team and keep improving the system with you." },
    ],
    faqs: [
      { question: "How much does custom software development cost?", answer: "It depends on scope, integrations and data migration, so we don't publish one price. After a free consultation we send a written estimate that shows what each part includes." },
      { question: "Is custom software better than an off-the-shelf product?", answer: "Not always. If a ready-made product covers your needs, we will tell you. Custom software makes sense when your process is what sets you apart, or when workarounds cost you time every week." },
    ],
  },
  "web-application-development": {
    cost: [
      "User roles, live features, payment flows and integrations affect the price more than the number of pages. A simple customer portal costs much less than a platform with several types of user.",
      "Not sure whether you need an application at all? Read [website vs web application](/blog/website-vs-web-application) first.",
    ],
    steps: [
      { title: "Define users and tasks", text: "We list who will use the app and the main jobs each person needs to finish." },
      { title: "Prototype the key screens", text: "You click through the main flows before any code is written." },
      { title: "Develop and test", text: "We build feature by feature, with testing and code review along the way." },
      { title: "Deploy and monitor", text: "We launch on cloud hosting with backups, error tracking and performance checks." },
    ],
    faqs: [
      { question: "How much does it cost to build a web application?", answer: "The main factors are the number of user roles, the complexity of each workflow and the systems it connects to. Share your feature list and we will prepare a written estimate." },
      { question: "How long does web application development take?", answer: "A focused first version usually takes a few months. We agree on the features for launch first, then add the rest in later releases." },
    ],
  },
  "mobile-app-development": {
    cost: [
      "The biggest decisions are one shared codebase or two native apps, whether the app needs its own backend, and features such as offline use, maps, payments or chat.",
      "Compare [native and cross-platform apps](/blog/native-vs-cross-platform-apps), or see [Flutter vs React Native](/blog/flutter-vs-react-native) if you have already chosen one codebase.",
    ],
    steps: [
      { title: "Choose the approach", text: "We recommend native or cross-platform based on your features, users and budget." },
      { title: "Design for real use", text: "We design the main screens and test the flow on an actual phone." },
      { title: "Build the app and backend", text: "You receive test builds to try on your own device during development." },
      { title: "Submit and support", text: "We prepare the store listings, handle review and keep the app updated." },
    ],
    faqs: [
      { question: "How much does it cost to develop a mobile app?", answer: "Cost depends on the platforms, the number of features and whether a new backend is needed. One cross-platform codebase is usually cheaper than two native apps. We give a written estimate after the consultation." },
      { question: "How long does it take to build a mobile app?", answer: "A simple app can take two to three months, and larger apps take longer. App store review adds some time at the end, so we include it in the plan." },
    ],
  },
  "ai-machine-learning": {
    cost: [
      "Cost depends on the state of your data, whether an existing model can do the job, how accurate the result must be, and the running cost of each request.",
      "Many projects start with a small pilot using existing models and your own documents. See [what RAG is](/blog/what-is-rag) for the most common approach.",
    ],
    steps: [
      { title: "Pick one valuable task", text: "We look for a task with a clear cost today and a result you can measure." },
      { title: "Check the data", text: "We review what you have, what is missing and what must stay private." },
      { title: "Run a pilot", text: "A small version is tested on real examples against an agreed target." },
      { title: "Integrate and monitor", text: "We connect it to your systems and keep checking quality and cost." },
    ],
    faqs: [
      { question: "How much does AI development cost?", answer: "A pilot that uses an existing model costs far less than training your own. We estimate both the build and the monthly running cost, so there are no surprises after launch." },
      { question: "Which AI models do you work with?", answer: "We work with commercial models such as those from OpenAI, as well as open-source models. The choice depends on accuracy, privacy needs, language and running cost." },
    ],
  },
  "ai-chatbots-automation": {
    cost: [
      "The price depends on the number of channels, how many systems the assistant must read from or write to, and how much content it needs to know.",
      "Start with your most common questions. Our lists of [business tasks to automate with AI](/blog/business-tasks-to-automate-with-ai) and [chatbot planning tips](/blog/ai-chatbots-for-business-practical-guide) can help you choose.",
    ],
    steps: [
      { title: "Collect real questions", text: "We study your messages, tickets and emails to see what people actually ask." },
      { title: "Prepare the knowledge", text: "We organise approved answers and decide what the assistant must never do." },
      { title: "Build and test", text: "We test it with real conversations, including unclear and difficult ones." },
      { title: "Launch with a safety net", text: "Your team can take over any chat, and we improve the answers from the logs." },
    ],
    faqs: [
      { question: "How much does an AI chatbot cost?", answer: "There is a build cost and a monthly cost for the AI model and messaging channel. Both depend on the number of conversations and integrations. We estimate them separately before you decide." },
      { question: "Can you build a WhatsApp chatbot for my business?", answer: "Yes. We build WhatsApp assistants on the official WhatsApp Business Platform, with a hand-over to your team when a person is needed." },
    ],
  },
  "saas-development": {
    cost: [
      "Accounts, billing, permissions and an admin area are needed in almost every SaaS product, so they form the base cost. Your own features come on top.",
      "Keeping the first version small is the most effective saving. Our [SaaS MVP roadmap](/blog/saas-mvp-development-roadmap) shows how to choose what goes in.",
    ],
    steps: [
      { title: "Test the idea", text: "We define the customer, the problem and the one thing the product must do well." },
      { title: "Design the MVP", text: "We plan the main flow, the pricing plans and the sign-up process." },
      { title: "Build the platform", text: "Accounts, billing and data separation are built in from the start." },
      { title: "Learn and scale", text: "We use real customer behaviour to decide what to build next." },
    ],
    faqs: [
      { question: "How much does it cost to build a SaaS product?", answer: "It depends on how many features the first version needs and how complex billing and permissions are. We help you cut the scope to what early customers will pay for, then estimate that." },
      { question: "What is multi-tenant architecture?", answer: "It means many customers share one application while their data stays separate. It keeps running costs lower and lets you release updates to everyone at once." },
    ],
  },
  "ecommerce-development": {
    cost: [
      "A store on an existing platform costs less than a fully custom one. After that, the price depends on design, number of products, payment and delivery options, and connections to stock or accounting systems.",
      "Compare your platform options in [Shopify vs WooCommerce](/blog/shopify-vs-woocommerce).",
    ],
    steps: [
      { title: "Choose the platform", text: "We compare options against your catalogue, markets and monthly costs." },
      { title: "Design the buying journey", text: "We plan the path from product to payment, starting with phones." },
      { title: "Build and connect", text: "We set up products, payments, delivery and the tools you already use." },
      { title: "Launch and improve", text: "We test real orders, protect your search rankings and track where buyers leave." },
    ],
    faqs: [
      { question: "How much does it cost to build an online store?", answer: "A store built on Shopify or WooCommerce is the most affordable start. Custom design, many integrations or a marketplace raise the cost. We send a written estimate after seeing your requirements." },
      { question: "How can I reduce abandoned carts?", answer: "Show delivery costs early, allow guest checkout, keep forms short and offer payment methods your customers trust. We build these in and then test improvements using your own data." },
    ],
  },
  "ui-ux-design": {
    cost: [
      "Price depends on the number of unique screens, how much user research is needed, and whether you want a full design system or only the main flows.",
      "See each stage explained in our guide to the [UI/UX design process](/blog/ui-ux-design-process).",
    ],
    steps: [
      { title: "Understand the users", text: "We learn who uses the product, what they need and where they get stuck." },
      { title: "Sketch the structure", text: "Wireframes settle the layout and flow before colour and detail." },
      { title: "Design and prototype", text: "You get a clickable version to test with real people." },
      { title: "Hand over to development", text: "Developers receive organised files, components and clear notes." },
    ],
    faqs: [
      { question: "How much do UI/UX design services cost?", answer: "Cost follows the number of screens and the depth of research. Redesigning one important flow is a good low-cost way to start. We estimate after reviewing your product." },
      { question: "What is the difference between UI and UX design?", answer: "UX design decides how a product works and how people complete a task. UI design decides how it looks: type, colour, spacing and components. Good products need both." },
    ],
  },
  "api-development-integrations": {
    cost: [
      "The number of systems matters less than their quality. A well-documented API is quick to connect, while an old system with no documentation takes more time. Two-way syncing also costs more than one-way.",
      "New to the topic? Read [what API integration is](/blog/what-is-api-integration).",
    ],
    steps: [
      { title: "Map the data", text: "We list which data moves, in which direction and how often." },
      { title: "Check each system", text: "We confirm access, limits and security rules before estimating." },
      { title: "Build and test", text: "We test with sample data, including failures and duplicates." },
      { title: "Monitor in use", text: "Logs and alerts show problems before your customers notice them." },
    ],
    faqs: [
      { question: "How much does API integration cost?", answer: "It depends on how many systems you connect, how good their APIs are and whether data must sync both ways. We check the documentation first, then give you a written estimate." },
      { question: "How long does an API integration take?", answer: "Connecting two modern systems can take a few days to a few weeks. Older systems, large data sets or strict approval processes take longer." },
    ],
  },
  "cloud-solutions": {
    cost: [
      "There are two costs: the setup or migration work, and the monthly bill from your cloud provider. Good architecture lowers the second one for years.",
      "Prepare with our [cloud migration checklist](/blog/cloud-migration-checklist), or see how to [reduce cloud costs](/blog/reduce-cloud-costs) you already have.",
    ],
    steps: [
      { title: "Review what you run", text: "We list your applications, data, dependencies and current costs." },
      { title: "Plan the target setup", text: "We design for security, backups and a sensible monthly budget." },
      { title: "Move in stages", text: "Low-risk systems go first, with a way back at every step." },
      { title: "Automate and monitor", text: "We set up automatic deployment, alerts and regular cost reviews." },
    ],
    faqs: [
      { question: "How much does cloud migration cost?", answer: "It depends on the number of systems, the amount of data and how much must be rebuilt. We estimate the migration work and the expected monthly cloud bill separately." },
      { question: "What is DevOps and do we need it?", answer: "DevOps means automating how software is tested, released and monitored. If releases are slow, risky or done by hand, it usually pays for itself quickly." },
    ],
  },
  "website-development": {
    cost: [
      "The price depends on the number of page designs, whether the content is ready, and extras such as booking, several languages or a customer area.",
      "Choosing a platform? Compare [WordPress and a custom website](/blog/wordpress-vs-custom-website).",
    ],
    steps: [
      { title: "Set the goal", text: "We agree what the website should achieve and which pages it needs." },
      { title: "Plan content and design", text: "We structure each page around what your visitors want to know." },
      { title: "Build and optimise", text: "We develop for speed, phones, accessibility and search engines." },
      { title: "Launch and hand over", text: "We set up analytics and show your team how to update the site." },
    ],
    faqs: [
      { question: "How much does a business website cost?", answer: "It depends on the number of unique pages, the design and any special features. A small company website costs far less than one with bookings or customer accounts. We send a written estimate after a short call." },
      { question: "Should I choose WordPress or a custom website?", answer: "WordPress suits content-focused websites that your team edits often. A custom build suits you if speed, special features or tight security matter most. We work with both." },
    ],
  },
  "seo-digital-marketing": {
    cost: [
      "Cost depends on the size of your website, how strong your competitors are, how much new content you need and whether you also run paid campaigns.",
      "You can check the basics yourself with our [technical SEO checklist](/blog/technical-seo-checklist-for-business-websites) and guide to [Core Web Vitals](/blog/improve-core-web-vitals).",
    ],
    steps: [
      { title: "Audit the website", text: "We find the technical, content and speed problems that hold you back." },
      { title: "Research searches", text: "We find what your customers type and which pages should answer them." },
      { title: "Fix and publish", text: "We correct the technical issues first, then improve and add content." },
      { title: "Measure and adjust", text: "We report on visits and enquiries, then put effort where it works." },
    ],
    faqs: [
      { question: "How much do SEO services cost?", answer: "It depends on your website, your market and your goals. We start with an audit so you can see which work matters most before agreeing to anything monthly." },
      { question: "Is SEO better than paid advertising?", answer: "They do different jobs. Ads bring visitors straight away and stop when you stop paying. SEO takes longer to build but keeps bringing visitors. Many businesses use ads while their SEO grows." },
    ],
  },
};
