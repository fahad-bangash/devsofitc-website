import type { Article } from "@/lib/article";

/** Articles about AI, integrations, cloud, performance and security. */
export const technologyArticles: Article[] = [
  {
    slug: "what-is-rag",
    title: "What Is RAG? Retrieval-Augmented Generation Explained for Business",
    metaTitle: "What Is RAG? Retrieval-Augmented Generation Explained",
    description:
      "What is RAG in AI? A plain-English explanation of retrieval-augmented generation, how it works, what it costs to run, and when your business should use it.",
    category: "AI & Automation",
    imageAlt: "Illustration of documents feeding an AI assistant that answers a question",
    relatedServices: ["ai-machine-learning", "ai-chatbots-automation"],
    takeaways: [
      "RAG turns your own documents into an AI knowledge base the model can answer from.",
      "It reduces wrong answers but does not remove them completely.",
      "The quality of your documents matters more than the choice of model.",
    ],
    content: `
Ask a general AI assistant about your refund policy and it will either say it does not know or, worse, invent something believable. It was never given your policy. Retrieval-augmented generation, or RAG, solves this by handing the model the right information at the moment of the question.

## A simple way to picture it
Imagine an exam. A normal language model answers from memory. With RAG, it sits an open-book exam: before answering, it looks up the relevant pages and uses them.

## How it works, step by step
1. **Prepare.** Your documents are divided into short passages and stored in a searchable index.
2. **Search.** When someone asks a question, the system finds the passages that best match its meaning.
3. **Answer.** The model receives the question and those passages, with an instruction to answer from them.
4. **Show sources.** The reply can link to the documents it used, so that people can check.

## Why businesses use it
- **Current answers.** Update a document and the next answer reflects it. There is no need to train a model again.
- **Checkable answers.** Staff can open the source and confirm.
- **Control.** You decide which documents are included and who may see them.

Typical uses are customer support, internal policy questions, product information and searching long contracts or manuals.

## RAG or fine-tuning?
| | RAG | Fine-tuning |
| --- | --- | --- |
| Best for | Facts that change | Style, format or a narrow skill |
| Updating | Change the document | Train again |
| Shows sources | Yes | No |
| Starting effort | Moderate | Higher, needs good examples |

They can be combined, but most companies should begin with RAG.

## Where it goes wrong
**Messy documents.** If three versions of a policy exist, the assistant may use the wrong one. Clean up first.

**Poor search.** If the right passage is not found, the best model in the world cannot use it. Most of the work in a good RAG system goes into search quality.

**No permission rules.** The assistant must respect who is allowed to see what. Salary documents should never appear in an answer to the whole company.

**No way to say "I don't know".** Tell the system to admit when the documents do not contain an answer, and to pass the question to a person.

## What it costs to run
You pay to prepare the documents, store the index and generate each answer. The cost per question is usually small, but it grows with long passages and heavy use. Set limits, and test with real questions to see a realistic figure before launch.

## How to begin
1. Choose one topic with clear, current documents.
2. Collect fifty real questions and the correct answers.
3. Build a small version and measure how many it gets right.
4. Fix the documents and the search before changing the model.
5. Release to a small group, and review conversations every week.

Those fifty questions are the most valuable part of the project. They turn "it seems good" into a number you can improve. For the wider picture, read our [practical guide to AI chatbots](/blog/ai-chatbots-for-business-practical-guide).
`,
    faqs: [
      { question: "Does RAG stop AI from making things up?", answer: "It reduces the problem a great deal, because answers are based on supplied text. It does not remove it completely, so test regularly and show sources." },
      { question: "Is our data used to train the AI model?", answer: "That depends on the provider and the plan. Many business plans state that customer data is not used for training. Check the current terms before you send anything sensitive." },
      { question: "What kinds of documents can be used?", answer: "Web pages, PDFs, Word files, help articles and database records all work. Scanned pages need text recognition first, and complicated tables need extra care." },
    ],
  },
  {
    slug: "business-tasks-to-automate-with-ai",
    title: "10 Business Tasks You Can Automate With AI (and 3 You Shouldn't)",
    metaTitle: "10 Business Tasks to Automate With AI (and 3 to Avoid)",
    description:
      "Ten realistic business tasks to automate with AI, from sorting email to processing invoices, plus three to leave to people and a simple way to pick your first.",
    category: "AI & Automation",
    imageAlt: "Illustration of an automation flow moving documents and messages between steps",
    relatedServices: ["ai-chatbots-automation", "ai-machine-learning"],
    takeaways: [
      "Good candidates are frequent, repetitive and easy to check.",
      "Begin with AI preparing work and a person approving it.",
      "Measure the time saved, including the time spent on corrections.",
    ],
    content: `
AI automation works best on unglamorous jobs: the ones done fifty times a week that nobody enjoys. Here are ten that are realistic today, followed by three that should stay with people.

## 10 tasks worth automating
### 1. Sorting incoming email
AI reads each message, identifies the topic and sends it to the right person with a suggested priority.

### 2. Drafting replies
It prepares an answer from your approved information. A member of staff reads, edits and sends it.

### 3. Reading invoices and receipts
It extracts the supplier, date, total and line items, then places them in your accounting system for approval.

### 4. Summarising meetings and calls
It produces decisions and action points from a transcript. Always tell people when they are being recorded.

### 5. Answering common customer questions
An assistant handles opening hours, order status and simple policies, and passes the rest to your team.

### 6. Qualifying enquiries
It asks a few questions, records the answers in your CRM and alerts sales when a request looks promising.

### 7. Writing first drafts of product descriptions
It turns a list of specifications into readable text, which a person checks for accuracy.

### 8. Tagging and organising documents
It names, classifies and files contracts or reports so that they can be found again.

### 9. Finding patterns in feedback
It groups hundreds of reviews or survey answers by theme, with examples of each.

### 10. Checking data entry
It flags unusual values, duplicates and missing fields before they cause trouble.

## 3 tasks to keep with people
- **Final decisions about people**, such as hiring, dismissal or credit. These need judgement, explanation and often legal care.
- **Sensitive conversations**, such as complaints, bad news or medical matters.
- **Anything where a rare mistake is very expensive** and no one would notice it in time.

AI can still help prepare information for these. It should not have the last word.

## How to choose the first one
Score each idea from 1 to 5 on four questions.

| Question | A high score means |
| --- | --- |
| How often does it happen? | Many times a day |
| How long does it take? | Several minutes each time |
| How easy is it to check? | A mistake is obvious |
| How serious is a mistake? | It is easy to correct |

Begin with the highest total. A small success builds trust and teaches your team how AI behaves.

## Roll it out safely
1. Run it beside the current process for two weeks and compare the results.
2. Keep a person approving every result at first.
3. Allow automatic handling only for cases it gets right consistently.
4. Keep a record of what it did, and review a sample every month.

Not everything needs AI. If a rule is always the same, such as "send a reminder after seven days", ordinary automation is cheaper and more reliable. Use AI where the input is messy language, images or documents. When it must use your company's knowledge, look at [retrieval-augmented generation](/blog/what-is-rag).
`,
    faqs: [
      { question: "Do we need our own AI model?", answer: "Almost never at the start. Existing models accessed through an API are enough for most business tasks." },
      { question: "Will automation replace our staff?", answer: "In most small and medium companies it removes parts of a job, not the whole job. Involve staff early, because they know which steps waste time." },
      { question: "How do we keep customer data safe?", answer: "Send only the data a task needs, use a provider with suitable business terms, limit who has access, and follow the privacy laws that apply to you." },
    ],
  },
  {
    slug: "what-is-api-integration",
    title: "What Is API Integration? A Guide for Business Owners",
    description:
      "What is API integration and how can it save your team time? Clear examples, common types, cost factors and questions to ask before you begin.",
    category: "Cloud & Security",
    imageAlt: "Illustration of business systems connected through a central API",
    relatedServices: ["api-development-integrations", "custom-software-development"],
    takeaways: [
      "An API is an agreed way for two systems to exchange information.",
      "Integration removes copying between tools and the mistakes that come with it.",
      "Plan for failures: what happens when one system is unavailable?",
    ],
    content: `
If someone in your company copies orders from one screen into another, you have a job for API integration. It connects your systems so that information is entered once and appears everywhere it is needed.

## What is an API?
API stands for application programming interface. Think of a waiter in a restaurant. You do not walk into the kitchen. You order from a menu, the waiter carries the request, and the dish comes back. An API is the menu and the waiter: it lists what you can ask a system for and brings back the answer.

## What API integration looks like
- A new online order creates an invoice in your accounting software
- A form on your website adds a contact to your CRM
- Your app shows live delivery status from the courier
- A payment updates the order and sends a receipt
- New employees receive accounts in every tool on their first day

## Three ways to connect systems
| Approach | Good for | Limits |
| --- | --- | --- |
| Built-in connection | Popular tools with a ready link | You accept how it works |
| Automation platform | Simple flows between common apps | Cost grows with volume, and complex rules are awkward |
| Custom integration | Important or unusual processes | Needs development and maintenance |

Begin with the simplest one that truly meets the need. Many companies use all three.

## What affects the cost
- **Quality of the documentation.** Clear documentation can halve the effort.
- **Direction.** Sending data one way is easier than keeping two systems in step.
- **Volume and speed.** Ten records a day is very different from ten thousand an hour.
- **Differences in the data.** One system stores a full name, the other needs first and last name separately.
- **Access.** Some vendors charge for API use or require approval.

## Plan for things going wrong
Every integration will meet a failure sooner or later. A reliable one does the following:

1. Tries again after a short wait when a system does not respond.
2. Never creates the same order twice when it repeats a request.
3. Keeps a record of what was sent and received.
4. Tells a named person when something needs attention.

Ask any developer how they will handle these four points. The answer reveals a lot about their experience.

## Keep it secure
Give each integration its own key with only the permissions it needs. Store keys in a secure place, never in emails or in the code itself, and replace them if someone with access leaves. Send as little personal data as possible.

## Questions to ask before you begin
- Which system holds the correct version of each piece of data?
- How quickly must a change appear in the other system?
- Who will be told if it stops working?
- Does each tool offer an API on our current plan?

Answer these and you will have most of a specification. Our [requirements guide](/blog/how-to-write-software-requirements) helps with the rest.
`,
    faqs: [
      { question: "What if our software has no API?", answer: "There may be other routes, such as scheduled file exports or direct database access. They need more care. It may also be a sign that the tool is due for replacement." },
      { question: "How long does an integration take?", answer: "A simple one-way connection between well-documented systems can take days. A two-way link with an older system can take several weeks." },
      { question: "What is the difference between an API and a webhook?", answer: "With an API, your system asks for information. With a webhook, the other system tells yours as soon as something happens. Good integrations often use both." },
    ],
  },
  {
    slug: "cloud-migration-checklist",
    title: "Cloud Migration Checklist: How to Move Without the Drama",
    metaTitle: "Cloud Migration Checklist: A Step-by-Step Guide",
    description:
      "A step-by-step cloud migration checklist covering planning, security, testing, switch-over and rollback, so you can move your systems with little downtime.",
    category: "Cloud & Security",
    imageAlt: "Illustration of servers moving into a cloud along a checklist",
    relatedServices: ["cloud-solutions", "api-development-integrations"],
    takeaways: [
      "Know what you have, and what depends on it, before moving anything.",
      "Move something small and unimportant first.",
      "Never switch over without a tested way back.",
    ],
    content: `
Moving to the cloud can give you better reliability, easier growth and fewer machines to look after. It can also bring surprise bills and a stressful weekend. The difference is preparation. Use this checklist from beginning to end.

## Before you decide
- Write down why you are moving. Cost, reliability, growth and ageing hardware lead to different plans.
- List every application, database, scheduled job and file store.
- Note who uses each one and what would happen if it were offline for an hour.
- Mark systems that can be switched off instead of moved. There are usually some.

## Choose an approach for each system
| Approach | Meaning | Use it when |
| --- | --- | --- |
| Move as it is | Copy to cloud servers with few changes | Time is short |
| Adjust | Use managed databases or storage | You want less daily care |
| Rebuild | Redesign the application | It no longer meets your needs |
| Replace | Switch to a ready-made service | The task is standard |
| Keep | Leave it where it is | Law, cost or hardware requires it |

You do not need one answer for everything.

## Prepare the new environment
1. Create the cloud account in your company's name, with two-step sign-in for every administrator.
2. Separate live systems from test systems.
3. Give each person only the access they need.
4. Choose where data will be stored, and check any legal requirements about location.
5. Turn on backups, logging and spending alerts before the first system arrives.

## Test the move
- Begin with a small system that few people use
- Copy the data and compare record counts and totals
- Measure speed from the places where your users are
- Restore a backup to prove that it works
- Rehearse the complete switch-over and write down how long each step takes

## Switch over
Choose a quiet time, and tell users in advance. Stop changes on the old system, copy the last of the data, run your checks, then direct users to the new system. Lowering the DNS lifetime a day or two earlier helps the change reach people faster.

Agree on two things beforehand: who makes the decision to go ahead, and what result would make you go back.

## Keep a way back
Leave the old system ready but unused for an agreed period. Remember that once new data is saved in the cloud, going back means bringing that data with you. Plan for it before the day, not during it.

## After the move
- Watch errors, speed and cost every day for the first two weeks
- Remove old access, keys and firewall rules
- Update your documentation and emergency contacts
- Switch off the old servers once you are sure, and erase the data safely
- Review sizes after a month, because most systems start larger than they need to be

That last point has the quickest reward. Our guide to [reducing cloud costs](/blog/reduce-cloud-costs) explains where to look.
`,
    faqs: [
      { question: "How long does a cloud migration take?", answer: "A single website or small application can move in days. A company with many connected systems should plan in months and move them in groups." },
      { question: "Will there be downtime?", answer: "Often a short, planned interruption is the simplest option. Near-zero downtime is possible but needs more preparation and cost, so save it for systems that truly need it." },
      { question: "Is the cloud cheaper than our own servers?", answer: "Not automatically. It is cheaper when you match resources to real use and reduce maintenance work. Moving oversized servers without changes can cost more." },
    ],
  },
  {
    slug: "reduce-cloud-costs",
    title: "How to Reduce Cloud Costs Without Slowing Down Your Product",
    metaTitle: "How to Reduce Cloud Costs: A Practical Guide",
    description:
      "Practical ways to reduce cloud costs on AWS, Azure or Google Cloud: find waste, resize servers, manage storage, use commitments and stop surprise bills.",
    category: "Cloud & Security",
    imageAlt: "Illustration of a cloud bill going down on a chart",
    relatedServices: ["cloud-solutions"],
    takeaways: [
      "You cannot reduce what you cannot see, so label resources first.",
      "Remove waste before you buy discounts.",
      "Make cost a small monthly habit with one owner.",
    ],
    content: `
Cloud bills grow quietly. A test server is left running, a database is sized for a launch day that has passed, and backups are kept for ever. None of it is dramatic, but together it adds up. Good cloud cost optimization brings the bill down in a sensible order. Here is how.

## Step 1: See where the money goes
Open the cost report from your provider and sort it by service. In most accounts a few services make up most of the bill. Then add labels, usually called tags, to every resource: which product, which environment and which team. Without them you will find costs that nobody can explain.

Set a budget alert today. It takes minutes and prevents the worst surprises.

## Step 2: Remove what nobody uses
- Servers and databases from finished projects
- Storage disks that are no longer attached to anything
- Old snapshots and backups beyond your retention rule
- Unused public IP addresses and load balancers
- Test environments that nobody has opened for months

Check with the owner before deleting, and take a final backup when in doubt.

## Step 3: Turn things off when nobody is working
A development environment used on weekdays for ten hours is needed for about 50 of the 168 hours in a week. Switching it off automatically for the rest removes roughly 70 percent of its running time.

## Step 4: Match size to real use
Look at processor and memory use over the last month. If a server rarely goes above a quarter of its capacity, try the next size down and watch it. Do one at a time, and keep room for busy periods. Automatic scaling helps when traffic rises and falls through the day.

## Step 5: Manage storage
| Data | What to do |
| --- | --- |
| Used daily | Keep on standard storage |
| Used now and then | Move to a cheaper, less frequent tier |
| Kept for legal reasons | Move to archive storage |
| Logs | Delete automatically after a set time |

Read the retrieval charges first. Archive storage is cheap to keep but can be expensive or slow to read.

## Step 6: Reduce data transfer
Moving data out of the cloud or between regions is often charged. Serve images and files through a CDN, compress responses, and keep services that talk constantly in the same region.

## Step 7: Commit for a discount
Providers offer lower prices if you promise a level of use for one or three years. Do this last. If you commit before removing waste, you lock in the waste as well. Start by covering only the part of your use that never goes away.

## Make it a habit
Give one person responsibility, and spend thirty minutes a month on three questions:

1. What went up, and why?
2. What can we delete?
3. Is anything twice the size it needs to be?

## Do not cut the wrong things
Backups, monitoring and security are poor places to save. One serious incident costs far more than they do. If you are planning a move, include cost controls from the first day with our [cloud migration checklist](/blog/cloud-migration-checklist).
`,
    faqs: [
      { question: "How quickly will we see savings?", answer: "Deleting unused resources and switching off test systems shows up on the next bill. Resizing and storage changes usually follow within one or two months." },
      { question: "Should we use more than one cloud provider to save money?", answer: "Usually not. The extra complexity and data transfer often cost more than the price difference. It can make sense for specific legal or reliability needs." },
      { question: "Are serverless services cheaper?", answer: "They are often cheaper for light or irregular traffic because you pay per use. For steady, heavy traffic, a normal server can cost less. Compare using your own numbers." },
    ],
  },
  {
    slug: "improve-core-web-vitals",
    title: "How to Improve Core Web Vitals: LCP, INP and CLS Made Simple",
    metaTitle: "How to Improve Core Web Vitals: LCP, INP and CLS",
    description:
      "Learn what Core Web Vitals measure and how to improve LCP, INP and CLS with practical fixes for images, scripts, fonts and layout. Includes target scores.",
    category: "SEO",
    imageAlt: "Illustration of three speed gauges showing good website performance",
    relatedServices: ["website-development", "seo-digital-marketing"],
    takeaways: [
      "Targets: LCP within 2.5 seconds, INP within 200 milliseconds, CLS of 0.1 or less.",
      "Judge your site by real visitor data, not only by a laboratory score.",
      "Images and third-party scripts are the best places to begin.",
    ],
    content: `
Core Web Vitals are three measurements Google uses to describe how a page feels to a visitor. Does the main content appear quickly? Does the page respond when touched? Does it stay still while loading? They are part of Google's page experience signals, but the best reason to care is simpler: people leave slow pages.

## The three measurements
| Metric | What it measures | Good | Poor |
| --- | --- | --- | --- |
| LCP (Largest Contentful Paint) | When the main content appears | 2.5 seconds or less | More than 4 seconds |
| INP (Interaction to Next Paint) | How quickly the page reacts to taps and clicks | 200 ms or less | More than 500 ms |
| CLS (Cumulative Layout Shift) | How much the page jumps around | 0.1 or less | More than 0.25 |

A page passes when at least 75 percent of visits reach the "good" level for each one.

## Measure first
Enter your address in PageSpeed Insights. The top part shows real visitors, if your site has enough traffic. The lower part is a laboratory test. Google Search Console groups pages with similar problems, which tells you where one fix will help many pages.

If the two disagree, trust the real visitors.

## How to improve LCP
The main element is usually a large image or a heading.

- Resize images to the size at which they are shown, and use WebP or AVIF
- Do not lazy-load the main image. Load it with high priority
- Improve server response with caching and a CDN
- Remove scripts and styles that block the page from appearing

## How to improve INP
Slow reactions mean the browser is busy with JavaScript.

- Remove third-party scripts you no longer need, such as old chat boxes, trackers and pop-ups
- Load the remaining ones after the page is ready
- Break long tasks into smaller pieces
- Show a response immediately, such as a pressed button, and do heavy work afterwards

## How to improve CLS
Things jump when the browser does not know how much space to reserve.

- Give every image and video a width and height
- Reserve space for adverts, maps and embedded content
- Never insert a banner above content that is already visible
- Load fonts so that the fallback has a similar size

## An order that works
1. Fix the main image on your most visited pages.
2. Remove unused scripts.
3. Add missing image sizes.
4. Improve caching.
5. Measure again after about four weeks.

The wait matters. The data from real visitors covers the previous 28 days, so improvements appear gradually.

## Keep it in proportion
A perfect score is not the aim. Speed supports good content but does not replace it, and a fast page that answers nothing will not rank. Reach "good", keep it there, and put the rest of your time into being useful. For the wider picture, use our [technical SEO checklist](/blog/technical-seo-checklist-for-business-websites).
`,
    faqs: [
      { question: "Do Core Web Vitals affect Google rankings?", answer: "They are used by Google's ranking systems, but relevance and helpful content matter more. They are most likely to make a difference between pages of similar quality." },
      { question: "Why is my laboratory score different from the real data?", answer: "A laboratory test uses one simulated device and connection. Real data comes from many visitors with different phones, networks and locations." },
      { question: "What replaced First Input Delay (FID)?", answer: "Interaction to Next Paint (INP) replaced FID as a Core Web Vital in March 2024. It considers interactions throughout the visit, not only the first." },
    ],
  },
  {
    slug: "website-security-checklist",
    title: "Website Security Checklist for Small Businesses",
    description:
      "A practical website security checklist for small businesses: updates, passwords, backups, forms and hosting, plus what to do first if your site is hacked.",
    category: "Cloud & Security",
    imageAlt: "Illustration of a website protected by a shield and a checklist",
    relatedServices: ["website-development", "cloud-solutions"],
    takeaways: [
      "Most attacks are automatic and look for known, unpatched weaknesses.",
      "Updates, two-step sign-in and tested backups prevent most of the damage.",
      "Write your response plan before you need it.",
    ],
    content: `
Small companies often assume that nobody would bother to attack them. In reality, most attacks are carried out by programs that scan the whole internet for known weaknesses. They do not care who you are. The good news is that basic habits stop most of them.

## Accounts and access
- Turn on two-step sign-in for hosting, domain, email and website administration
- Use a password manager, with a different password for every service
- Give each person their own account, and never share one login
- Remove access on the day someone leaves
- Give editing rights only to people who need them

Your domain account deserves special care. Whoever controls it can redirect your website and your email.

## Software and updates
- Apply security updates to your website system, theme and plugins promptly
- Delete plugins and themes you do not use. Switching them off is not enough
- Install add-ons only from trusted sources
- Ask your developer how outdated libraries are detected in custom code

## Connection and hosting
- Use HTTPS on every page, with automatic certificate renewal
- Keep live and test sites separate, and protect the test site with a password
- Consider a web application firewall, which many CDN services include
- Check that error pages do not reveal technical details

## Forms and data
- Check every input on the server, not only in the browser
- Protect forms from automatic spam
- Collect only the information you need
- Never store card numbers. Let a payment provider handle them
- Delete personal data when you no longer have a reason to keep it

## Backups
A useful backup is automatic, stored somewhere other than the website server, and tested. Follow a simple rule: three copies, on two kinds of storage, with one in another location. Restore one every few months. An untested backup is only a hope.

## Monitoring
- Use an uptime service that alerts you when the site is down
- Add your site to Google Search Console, which reports some security problems
- Review administrator accounts every month

## If your site is hacked
1. **Do not delete anything yet.** Take a copy for investigation.
2. Put the site into maintenance mode or take it offline.
3. Change passwords for hosting, administration, database and email, from a clean computer.
4. Tell your host and your developer.
5. Restore a clean backup from before the attack, and apply every update before going online again.
6. Find out how they got in. If you skip this, they will return.
7. If personal data may be involved, get legal advice quickly. Some laws set short deadlines for reporting.

## Where to begin this week
If you do only three things, turn on two-step sign-in, install the waiting updates and test one backup. It is an afternoon of work and removes a large part of the risk.

Security is part of regular care, not a one-time project. Our guide to [software maintenance](/blog/software-maintenance-after-launch) shows how to make it routine.
`,
    faqs: [
      { question: "Does HTTPS mean my website is secure?", answer: "No. HTTPS protects information as it travels between the visitor and your site. It does not fix weak passwords or outdated software." },
      { question: "How often should I back up my website?", answer: "Base it on how much you could afford to lose. A shop with daily orders needs at least daily backups, while a rarely changed site may need them weekly and before every update." },
      { question: "Do I need a professional security test?", answer: "It is a good idea if you store sensitive data, take payments in your own system or run an application with user accounts. Test before launch and after major changes." },
    ],
  },
];
