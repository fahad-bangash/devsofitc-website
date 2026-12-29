import type { Article } from "@/lib/article";

/** Articles that help readers plan, budget and buy software. */
export const planningArticles: Article[] = [
  {
    slug: "custom-software-development-cost",
    title: "Custom Software Development Cost: What You Are Really Paying For",
    metaTitle: "Custom Software Development Cost: What Drives the Price",
    description:
      "What drives custom software development cost, how to estimate your own project, and practical ways to lower the price without lowering quality.",
    category: "Guides",
    imageAlt: "Illustration of a project estimate split into design, development, testing and support",
    relatedServices: ["custom-software-development", "saas-development"],
    takeaways: [
      "Cost follows effort: the number of features, integrations and user types matters more than the technology.",
      "Ask for a range with assumptions, not a single number.",
      "The cheapest way to save money is to build less in the first release.",
    ],
    content: `
"How much will it cost?" is the first question most people ask about custom software, and the honest answer is that it depends on decisions you have not made yet. That does not mean you have to guess your software budget. Once you know what drives the price, you can estimate your own project and judge any quote you receive.

## What you are paying for
Almost all of the cost of custom software is people's time. A typical project needs someone to define the product, someone to design it, developers to build it, and someone to test and release it. A quote is really a prediction of how many days each of them will need.

That is why two apps that look similar can have very different prices. The screens are the visible part. The rules, integrations and edge cases behind them take most of the time.

## The factors that change the price most
| Factor | Lower cost | Higher cost |
| --- | --- | --- |
| Users | One type of user | Several roles with different permissions |
| Platforms | Web only | Web, iOS and Android |
| Integrations | None, or one well-documented service | Several systems, especially older ones |
| Data | Starting fresh | Migrating years of existing records |
| Compliance | Standard good practice | Health, finance or other regulated data |
| Design | Clean, standard components | Custom visuals and animation |

Integrations deserve special attention. Connecting to a modern payment provider is routine. Connecting to a ten-year-old accounting system with no documentation can take longer than building the feature that needs it.

## How to estimate your own project
1. List what each type of user must be able to do, in plain sentences.
2. Mark each item as essential for launch, useful soon, or later.
3. List every outside system the software must talk to.
4. Send only the essential list to development companies and ask for a range.

A useful estimate shows its assumptions: "this includes two payment methods and one admin role". If the assumptions are missing, you cannot tell why one quote is half the price of another. Our guide to [writing a software requirements document](/blog/how-to-write-software-requirements) shows how to prepare that list.

## Costs that are often forgotten
- Hosting, email delivery, maps, payments and other monthly services
- App store developer accounts
- Security updates and bug fixes after launch
- Content, translations and staff training
- Changes you will want once real people use the product

Plan for these from the beginning. Software that nobody maintains becomes slower and less secure every year. We cover this in [software maintenance after launch](/blog/software-maintenance-after-launch).

## How to spend less without losing quality
**Release a smaller first version.** Every feature you postpone is a feature you do not pay to design, build, test and support before you know it is needed.

**Use existing services for common needs.** Sign-in, payments and email are solved problems. Pay for custom work only where it makes your business different.

**Decide quickly.** Projects slow down when questions wait a week for an answer. One person with the authority to decide saves real money.

**Do not cut testing.** Problems found by customers cost more to fix than problems found before release, and they cost you trust as well.

## When a low quote is a warning
A quote far below the others usually means something was left out: testing, project management, documentation or support. Ask what is not included. If the answer is vague, expect to pay for it later as a change request.
`,
    faqs: [
      { question: "Why do quotes for the same project vary so much?", answer: "Each company makes different assumptions about scope, quality and support. Ask every company to list its assumptions and what is excluded, then compare those before comparing prices." },
      { question: "Is custom software more expensive than a ready-made product?", answer: "It costs more at the start. It can cost less over time if a ready-made product charges per user, needs manual workarounds or cannot support the way you work." },
      { question: "Can I get a fixed price?", answer: "Yes, when the scope is small and clearly defined. For larger projects, a fixed price for a short discovery phase followed by staged estimates is usually safer for both sides." },
    ],
  },
  {
    slug: "custom-software-vs-off-the-shelf",
    title: "Custom Software vs Off-the-Shelf: How to Decide",
    description:
      "Should you buy a ready-made product or build custom software? A clear comparison of cost, speed, fit and ownership, with a simple test to help you decide.",
    category: "Guides",
    imageAlt: "Illustration comparing a ready-made software box with custom fitted building blocks",
    relatedServices: ["custom-software-development", "api-development-integrations"],
    takeaways: [
      "Buy for tasks every company does the same way. Build for the work that makes you different.",
      "Add up licences, workarounds and lost time, not just the purchase price.",
      "Many businesses do best with ready-made tools joined by a small custom layer.",
    ],
    content: `
Most businesses start with ready-made software, and they are right to. It is quick, tested and cheap to try. The question comes later, when the team is copying data between three tools and keeping a spreadsheet to track what none of them can do. Is it time to build your own?

## What each option means
**Off-the-shelf software** is a finished product sold to many customers, such as an accounting package or a CRM. You adapt your work to fit it.

**Custom software**, also called bespoke software, is designed for one organisation. It fits your process, and you decide what changes next.

## Side-by-side comparison
| | Off-the-shelf | Custom |
| --- | --- | --- |
| Time to start | Days | Weeks to months |
| Upfront cost | Low | Higher |
| Ongoing cost | Licence fees, often per user | Hosting and maintenance |
| Fit | Good for common needs | Matches your process |
| Control | The vendor decides the roadmap | You decide |
| Risk | Price changes or discontinued features | Depends on the quality of your development partner |

## Buy when the task is standard
Payroll, accounting, email and video calls work in much the same way everywhere. Vendors have spent years on the details, including legal rules that change every year. Building your own version rarely makes sense.

## Build when the process is your advantage
Custom software is worth considering when:

- Staff regularly work around the tool instead of with it
- You pay for several products and use a small part of each
- Per-user fees grow faster than the value you get
- Customers notice the limits, for example slow quotes or no online tracking
- The way you do something is the reason customers choose you

## A quick test
Write down the last five times your team said "the system can't do that". For each one, ask what it costs in hours per month. If the total is small, stay with what you have. If the same problem appears again and again, you have found a good candidate for a custom tool.

## The middle path
It is not all or nothing. A common and sensible setup keeps ready-made products for standard work and adds a small custom application where they fall short, connected through [APIs](/blog/what-is-api-integration). You keep the reliability of established tools and remove the manual copying between them.

Start with the one process that hurts most. A focused internal tool is cheaper and less risky than replacing everything at once, and it shows you whether custom work pays off in your business.

## Questions to ask before you build
1. Have we configured our current product properly, or only used the default settings?
2. Does an add-on or integration already solve this?
3. Who will own the new system inside the company?
4. What happens to our data if we change direction?

If you still want to build after answering these, you are building for a good reason. Next, read what drives [custom software development cost](/blog/custom-software-development-cost).
`,
    faqs: [
      { question: "Is custom software only for large companies?", answer: "No. Small businesses often benefit from one focused tool that removes a daily manual task. The scope should match the size of the problem." },
      { question: "Can custom software work with the tools we already use?", answer: "Usually yes. Most modern business products offer an API that lets a custom application read and update their data." },
      { question: "Who owns custom software?", answer: "That depends on your contract. Make sure it states that you own the source code once the work is paid for." },
    ],
  },
  {
    slug: "how-to-write-software-requirements",
    title: "How to Write a Software Requirements Document (With a Simple Template)",
    metaTitle: "How to Write a Software Requirements Document + Template",
    description:
      "Learn how to write a clear software requirements document without technical knowledge. Includes a simple template, good and bad examples, and common mistakes.",
    category: "Guides",
    imageAlt: "Illustration of a requirements document with a checklist and a pencil",
    relatedServices: ["custom-software-development", "ui-ux-design"],
    takeaways: [
      "Describe the problem and the people first, and the features second.",
      "Write each requirement so that someone can check whether it is done.",
      "Two to five clear pages are more useful than fifty vague ones.",
    ],
    content: `
A requirements document tells a development team what you need and why. You do not need technical knowledge to write a good one. In fact, the most useful documents are written in plain language by people who know the business well.

## Why it is worth the time
Without a written brief, every company you contact imagines a different product. You then receive quotes that cannot be compared. A short document fixes that. It also exposes disagreements inside your own team while they are still free to resolve.

## A simple template
Copy these headings and answer each one in a few sentences.

1. **Background.** Who are you, and what does your business do?
2. **Problem.** What is slow, expensive or impossible today?
3. **Goal.** How will you know the project worked?
4. **Users.** Who will use it, and how comfortable are they with technology?
5. **Must-have features.** What does each type of user need to do?
6. **Later features.** What can wait until after launch?
7. **Other systems.** What must it connect to?
8. **Constraints.** Deadline, budget range, languages, legal rules.
9. **Out of scope.** What are you deliberately not building?

The last heading is the one people skip, and it prevents the most arguments.

## Write requirements that can be checked
A requirement is good when two people would agree on whether it has been met.

| Vague | Clear |
| --- | --- |
| The system should be fast | Search results appear within two seconds |
| Easy to use | A new employee can create an order without training |
| Managers can see reports | Managers can view sales by month and branch, and export them to Excel |
| Secure login | Users sign in with email and password, and managers also confirm with a code |

## Use short user stories
A simple sentence pattern keeps features connected to real needs:

**As a [type of user], I want to [do something], so that [reason].**

For example: "As a clinic receptionist, I want to move an appointment to another day, so that I do not have to delete it and enter it again." The reason matters. It gives the team room to suggest a better solution than the one you first imagined.

## Common mistakes
- **Describing screens instead of needs.** "A blue button at the top right" is a design decision. Say what the person is trying to do.
- **Marking everything as essential.** If everything is a priority, nothing is. Try to keep the must-have list to one page.
- **Forgetting the unhappy path.** What happens when a payment fails, or a customer cancels?
- **Leaving out the people who will use it.** Ask them before you finish the document, not after launch.

## What happens next
A good development partner will not simply accept the document. They will ask questions, point out gaps and suggest simpler options. Treat that as a good sign. The document is the start of the conversation, and it should be updated as you learn.

When it is ready, use it to compare partners. Our guide on [choosing a software development company](/blog/how-to-choose-a-software-development-company) covers what to ask them.
`,
    faqs: [
      { question: "How long should a requirements document be?", answer: "For most small and medium projects, two to five pages is enough to get accurate quotes. Details can be added during discovery." },
      { question: "Do I need to choose the technology?", answer: "No. Mention any technology you already use or must use, and let the development team recommend the rest and explain why." },
      { question: "Should I include my budget?", answer: "A range helps. It lets a company propose something realistic instead of guessing, and it quickly shows whether expectations match." },
    ],
  },
  {
    slug: "fixed-price-vs-time-and-materials",
    title: "Fixed Price vs Time and Materials: Which Contract Is Right for You?",
    metaTitle: "Fixed Price vs Time and Materials: Which Is Right for You?",
    description:
      "Fixed price or time and materials? Compare the two main software development contracts, who carries the risk in each, and when a mix of both works best.",
    category: "Guides",
    imageAlt: "Illustration of two contracts side by side, one with a price tag and one with a clock",
    relatedServices: ["custom-software-development", "saas-development"],
    takeaways: [
      "Fixed price suits small, stable, well-defined work.",
      "Time and materials suits products that will change as you learn.",
      "A fixed-price discovery phase followed by monthly budgets gives you control and flexibility.",
    ],
    content: `
The contract you choose affects more than the invoice. It decides how easily you can change your mind, who pays when something takes longer than planned, and what the team is encouraged to focus on.

## How each model works
**Fixed price** means you agree on the scope and the total before work begins. The company delivers that scope for that amount.

**Time and materials** means you pay for the time actually spent, usually billed monthly or every two weeks. The scope can change along the way.

## Comparison
| | Fixed price | Time and materials |
| --- | --- | --- |
| Total cost | Known at the start | Estimated, then tracked |
| Changing scope | Needs a change request | Reorder the list |
| Detail needed up front | A lot | Enough to begin |
| Who carries the risk | Mostly the supplier | Shared |
| Your involvement | Lower | Regular |
| Best for | Small, clear projects | Evolving products |

## The hidden side of fixed price
A fixed price feels safe, but the supplier has to protect itself. The quote usually includes extra money for unknowns, and you pay it whether or not problems appear. If the unknowns turn out worse than expected, the pressure falls on quality or on arguments about what was "in scope".

Fixed price works well when the work really is predictable: a marketing website, a defined integration, or a small tool with a finished design.

## The hidden side of time and materials
Here the risk is drift. Without limits, a project can continue comfortably for months without reaching a release. You can prevent this with a few simple rules:

- Set a monthly budget and a maximum total
- See working software at least every two weeks
- Keep a visible, ordered list of what comes next
- Ask for a time report with each invoice
- Keep the right to stop with short notice

## A mixed approach
Many projects work best in two steps.

1. **Discovery at a fixed price.** Two to four weeks to define the scope, design the key screens and produce a realistic estimate. You own the result and can take it elsewhere.
2. **Development in stages.** Either a fixed price per stage, or time and materials with an agreed monthly limit.

You learn how the team works before making a large commitment, and the estimate for the main work is based on something real.

## Which should you choose?
Ask one question: **how confident am I that the requirements will not change?**

If you are very confident, choose a fixed price. If you are building something new and expect to learn from users, choose time and materials with clear limits. If you are not sure, start with a paid discovery phase.

Whichever you choose, the contract should state who owns the code, how changes are agreed, what testing is included and what happens after launch. For the budget itself, see [what drives software development cost](/blog/custom-software-development-cost).
`,
    faqs: [
      { question: "Is fixed price always cheaper?", answer: "No. Fixed quotes usually include a margin for uncertainty. If the project goes smoothly, time and materials can cost less for the same work." },
      { question: "How do I control spending with time and materials?", answer: "Agree on a monthly limit, review working software every two weeks, and keep the most valuable work at the top of the list so you can stop at any point with something useful." },
      { question: "What is a change request?", answer: "It is a written agreement to add or alter work in a fixed-price project, including the effect on the cost and the schedule." },
    ],
  },
  {
    slug: "how-long-does-it-take-to-build-an-app",
    title: "How Long Does It Take to Build an App? A Realistic Timeline",
    metaTitle: "How Long Does It Take to Build an App? Realistic Timeline",
    description:
      "How long it takes to build an app, from first idea to app store release. See the stages, typical ranges, what causes delays and how to launch sooner.",
    category: "Web & Mobile",
    imageAlt: "Illustration of an app timeline with stages from discovery to launch",
    relatedServices: ["mobile-app-development", "ui-ux-design"],
    takeaways: [
      "A focused first version commonly takes three to six months from planning to release.",
      "Slow decisions and changing scope cause more delays than coding.",
      "Reserve time for store review and testing on real devices.",
    ],
    content: `
A simple app can be ready in a couple of months. A product with several user types, payments and an admin panel often takes half a year or more. The ranges below are planning figures, not promises, but they will help you set a sensible launch date.

## The stages and typical ranges
| Stage | What happens | Typical range |
| --- | --- | --- |
| Discovery | Goals, users, scope, technical plan | 1 to 3 weeks |
| Design | User flows, screens, clickable prototype | 2 to 6 weeks |
| Development | App, server, integrations, admin tools | 6 to 20 weeks |
| Testing | Devices, performance, security, fixes | Throughout, plus 1 to 3 weeks |
| Release | Store listing, review, launch | 1 to 2 weeks |

Stages overlap. Development can begin while later screens are still being designed, and testing should run from the first week of development.

## What makes an app take longer
- **More user types.** A delivery service needs a customer app, a driver app and an office dashboard. That is three products.
- **Real-time features.** Chat, live location and video need extra work and testing.
- **Offline use.** Saving changes without a connection and syncing them later is harder than it looks.
- **Payments and subscriptions.** Refunds, failed cards and store rules add cases to handle.
- **Old systems.** Waiting for access to another company's system can stop work completely.

## What causes delays in practice
The code is seldom the main problem. Projects usually slip because feedback takes too long, content is not ready, or new features are added without removing others. You can prevent most of this:

1. Name one person who can make decisions.
2. Answer questions within a day or two.
3. Prepare text, images and legal pages early.
4. When something new goes in, move something else out.

## Plan for the app stores
You need developer accounts with Apple and Google, and verifying a company account can take time. Both stores review apps before publishing them, and new accounts may have to complete a testing period first. Open the accounts at the start of the project, not in the last week.

Common reasons for rejection are simple ones: crashes, missing privacy information, a login the reviewer cannot use, or placeholder content.

## How to launch sooner
**Cut the first version.** Pick the one job people will install the app to do. Everything else can follow in updates.

**Consider cross-platform development.** One codebase for iOS and Android usually saves time compared with building twice. See [native vs cross-platform apps](/blog/native-vs-cross-platform-apps).

**Test the design first.** Changing a prototype takes minutes. Changing a finished feature takes days.

**Release to a small group.** A private test with real users finds problems no meeting will.

Launch is the beginning of the work. Reserve time and budget for the first two or three updates, because that is when you learn what people really need.
`,
    faqs: [
      { question: "Can an app be built in one month?", answer: "A very small app or a prototype can. A product with accounts, payments and an admin area needs longer if it is to be tested properly." },
      { question: "Does adding more developers make it faster?", answer: "Only up to a point. New people need time to learn the project, and some work cannot be split. A small, steady team is often quicker than a large new one." },
      { question: "How long does app store review take?", answer: "Many reviews finish within a few days, but it varies, and a rejection starts the process again. Leave at least one to two weeks before any public launch date." },
    ],
  },
  {
    slug: "outsourcing-software-development-guide",
    title: "Outsourcing Software Development: A Guide to Doing It Well",
    metaTitle: "Outsourcing Software Development: How to Do It Well",
    description:
      "How to outsource software development successfully: when it makes sense, how to run a safe trial, protect your code and data, and manage a remote team.",
    category: "Guides",
    imageAlt: "Illustration of teams in different places connected around one shared project",
    relatedServices: ["custom-software-development", "web-application-development"],
    takeaways: [
      "Outsource delivery, but keep product decisions inside your company.",
      "Start with a small paid project before signing a large contract.",
      "Your company should own the repositories, cloud accounts and domains from the first day.",
    ],
    content: `
Outsourcing gives you access to experienced people without months of hiring. The team may be close to your time zone, or further away, which is usually called offshore development. It can also go badly wrong when a company hands over an idea and hopes for the best. The difference is mostly in how the work is set up.

## When outsourcing makes sense
- You need skills you will not use every month
- You want to start soon, and hiring would take too long
- Your own team is busy with existing products
- You are testing an idea before building a permanent team

It makes less sense when nobody inside the company has time to answer questions. A remote team can build your product, but it cannot decide what your business needs.

## Three common models
| Model | How it works | Good for |
| --- | --- | --- |
| Project | The partner delivers an agreed result | Clear, limited scope |
| Dedicated team | A stable team works only on your product | Long-term products |
| Staff extension | Individual specialists join your team | Filling a skills gap |

## Check a partner properly
Look past the presentation. Ask to speak with the people who will do the work. Ask how they test, how they review code and what they would do if the project ran late. Give them a real problem from your business and notice whether they ask questions before offering an answer.

Our article on [choosing a software development company](/blog/how-to-choose-a-software-development-company) has a full list of questions.

## Start with a small paid trial
Two to four weeks on something real tells you more than any reference. Choose a piece of work that is useful by itself, such as a prototype, a small integration or a technical review. At the end, look at the result, but also at how the team communicated, estimated and handled surprises.

## Protect your business
1. **Own the accounts.** Create the code repository, cloud hosting, domain and app store accounts in your company's name, then invite the partner.
2. **Agree on ownership in writing.** The contract should transfer the source code and designs to you.
3. **Limit access to data.** Use test data for development. Give access to live customer data only when it is needed.
4. **Ask for documentation as you go.** A short, current guide to running the project is worth more than a long one written at the end.

## Make remote work feel close
Time zones are easier to handle than most people expect. What matters is a routine:

- A few hours of shared working time on most days
- One place for tasks and one for conversation
- A live demo every week or two, showing working software
- Decisions written down where everyone can find them

## Warning signs
Be careful if you only ever speak to a salesperson, if progress is described but never shown, if the team agrees with everything you say, or if you cannot see the code. Raise it early. Good partners respond with openness.

Outsourcing works when both sides act as one team with one goal. Choose a partner you would be happy to have in your own office, and treat them that way.
`,
    faqs: [
      { question: "Is it safe to share my idea with an outsourcing company?", answer: "Sign a confidentiality agreement before sharing sensitive details. Clear contracts, controlled access and accounts in your own name protect you far more than secrecy alone." },
      { question: "What if I want to move development in-house later?", answer: "Plan for it from the start. If you own the code and accounts and the documentation is current, a handover can be completed in weeks." },
      { question: "How much of my time will it take?", answer: "Expect a few hours each week for questions, demos and decisions. Projects without that time from the client usually run late." },
    ],
  },
  {
    slug: "software-maintenance-after-launch",
    title: "Software Maintenance After Launch: What It Includes and Why It Matters",
    metaTitle: "Software Maintenance After Launch: What It Includes",
    description:
      "What software maintenance includes after launch, how to plan a budget for it, what a support agreement should say, and the risks of doing nothing.",
    category: "Guides",
    imageAlt: "Illustration of a software dashboard surrounded by maintenance tools and update arrows",
    relatedServices: ["custom-software-development", "cloud-solutions"],
    takeaways: [
      "Maintenance covers fixes, security updates, monitoring and small improvements.",
      "Budget for it before launch, as a yearly cost.",
      "A good support agreement defines response times by how serious the problem is.",
    ],
    content: `
Launch day feels like the finish line. For the software, it is the first day of real use. People do things nobody predicted, browsers and phones update, and security problems are found in the building blocks every modern application relies on. Maintenance is how you stay ahead of all that.

## The four kinds of maintenance
| Type | Example |
| --- | --- |
| Corrective | Fixing a report that shows the wrong total |
| Adaptive | Supporting a new version of iOS or a changed payment API |
| Preventive | Updating libraries, improving slow queries, tidying risky code |
| Improving | Adding a filter that users keep asking for |

Most people think only of the first type. The other three are what keep software useful after a few years.

## What happens without it
Nothing, at first. That is the problem. Then a library stops receiving security fixes, an outside service switches off an old version of its API, and a small change becomes difficult because everything underneath is out of date. Catching up after three quiet years usually costs more than steady care would have.

## A sensible routine
**Every day (automatic):** backups, uptime checks and error alerts.

**Every month:** apply security updates, review errors, check that a backup can really be restored, look at page speed.

**Every three months:** review hosting costs, remove unused features and accounts, plan improvements using feedback.

**Every year:** update major versions, review security as a whole, and ask whether the product still fits the business.

## How to plan the budget
Treat maintenance as a yearly running cost, like insurance or rent. The right amount depends on how many people use the software, how much it changes and how serious an hour offline would be. An internal tool for ten people needs far less than an online shop.

Ask your development partner for two figures: the minimum to keep the product safe and running, and a second amount for improvements. Keeping them separate prevents new features from using up the money meant for security.

## What a support agreement should say
- How to report a problem, and to whom
- Response times based on severity, for example "service down" compared with "text error"
- Hours of cover and time zone
- What is included each month and what costs extra
- Who has access to servers, code and data
- How either side can end the agreement, and how the handover works

## Start before launch
The best time to prepare is during development. Ask for automatic tests, monitoring, written setup instructions and accounts in your company's name. These make every later change cheaper, whoever does the work.

If you have inherited an older system, begin with a technical review. It gives you a list of risks in order, so you can deal with the important ones first. The [website security checklist](/blog/website-security-checklist) is a useful starting point.
`,
    faqs: [
      { question: "Can a different company maintain our software?", answer: "Yes, if you own the code and have access to the hosting accounts. A new team will normally begin with a review to learn the system and list risks." },
      { question: "How often should software be updated?", answer: "Apply security updates as soon as is practical. Group smaller improvements into regular releases, such as every two to four weeks." },
      { question: "Is maintenance the same as support?", answer: "They overlap. Support helps people who have a problem. Maintenance keeps the software itself healthy. Many agreements include both." },
    ],
  },
];
