import type { Article } from "@/lib/article";

/** Articles about websites, apps, design and online stores. */
export const productArticles: Article[] = [
  {
    slug: "native-vs-cross-platform-apps",
    title: "Native vs Cross-Platform Apps: Which Should You Build?",
    description:
      "Native or cross-platform? Compare cost, speed, performance and maintenance, and see which approach fits your app, your budget and your users.",
    category: "Web & Mobile",
    imageAlt: "Illustration of two separate phones compared with two phones sharing one codebase",
    relatedServices: ["mobile-app-development", "ui-ux-design"],
    takeaways: [
      "Cross-platform is the sensible default for most business apps.",
      "Go native when the app depends on demanding graphics or the newest device features.",
      "Design quality affects how an app feels more than the framework does.",
    ],
    content: `
If you want an app on both iPhone and Android, you have two main choices. You can build two separate apps, one for each system, or one shared app that runs on both. The choice affects your budget for years, so it is worth understanding.

## What the terms mean
**Native apps** are built with each platform's own tools: Swift for iOS and Kotlin for Android. You have two codebases and often two sets of skills.

**Cross-platform apps** share most of their code between both systems, using a framework such as [Flutter or React Native](/blog/flutter-vs-react-native). They are still installed from the app stores and can use the camera, location and notifications.

## Comparison
| | Native | Cross-platform |
| --- | --- | --- |
| Codebases | Two | One, with small platform-specific parts |
| Time to build both apps | Longer | Shorter |
| Performance | The best available | Very good for most apps |
| New device features | Available immediately | Sometimes after a delay |
| Maintenance | Every change is made twice | Most changes are made once |
| Look and feel | Matches the platform by default | Needs care to feel right on both |

## When cross-platform is the better choice
Booking, ordering, messaging, dashboards, memberships and internal tools are all good candidates. These apps mostly show information, collect input and talk to a server. Users will not notice which framework was used, but they will notice if one platform receives updates months after the other.

Cross-platform is also a good way to test an idea. You reach both audiences with one budget and learn faster.

## When native is worth it
- Games and apps with heavy 3D graphics or video processing
- Apps that depend on constant background work or unusual hardware
- Products that must support new platform features on the day they appear
- Companies that already have separate iOS and Android teams

## The question of performance
Older cross-platform tools earned a reputation for feeling slow. Modern ones are much better, and most performance problems today come from other causes: oversized images, slow servers and too much work when the app opens. Test the app on an ordinary phone that is a few years old. That will tell you more than a benchmark.

## Do you need an app at all?
Sometimes the best answer is neither. If people will use your product only now and then, a good mobile website is easier to reach and has nothing to install. An app earns its place when people use it often, need it offline, or rely on notifications. Our comparison of [websites and web applications](/blog/website-vs-web-application) can help here.

## How to decide
1. Do you need both platforms at launch? If only one, native is a fair option.
2. Does the app need something a framework cannot do well? List the feature, then check it early with a small test.
3. Who will maintain it in three years? Choose technology you can hire for.

For most businesses the answers point to cross-platform, with a little native code where it matters.
`,
    faqs: [
      { question: "Do app stores accept cross-platform apps?", answer: "Yes. Apple and Google review the quality and behaviour of an app, not the framework used to build it." },
      { question: "Can I start cross-platform and move to native later?", answer: "Yes. Your server, designs and data stay the same, although the app itself would be rebuilt. Parts of a cross-platform app can also be written in native code." },
      { question: "Is a cross-platform app half the price of two native apps?", answer: "Not quite. The app code is shared, but design, server work, testing on both systems and store releases are still needed. The saving is real, but smaller than half of the whole project." },
    ],
  },
  {
    slug: "flutter-vs-react-native",
    title: "Flutter vs React Native: A Plain-English Comparison",
    description:
      "Flutter vs React Native explained for business owners: how they differ in language, design, performance and hiring, and how to pick one for your app.",
    category: "Web & Mobile",
    imageAlt: "Illustration of two app frameworks shown as two paths leading to the same phone",
    relatedServices: ["mobile-app-development"],
    takeaways: [
      "Both can produce excellent apps for iOS and Android.",
      "React Native suits teams that already use React and JavaScript.",
      "Flutter suits products with a strongly branded, custom interface.",
    ],
    content: `
Flutter and React Native are the two best-known ways to build one app for iPhone and Android. Developers have strong opinions about them. As a business owner, you mainly need to know what changes for you.

## The short version
Both are mature, free to use and backed by large companies: Google created Flutter, and Meta created React Native. Both can build a fast, attractive app. The best choice usually depends on the people building it and the kind of interface you want.

## How they differ
| | Flutter | React Native |
| --- | --- | --- |
| Language | Dart | JavaScript or TypeScript |
| Interface | Draws its own components | Uses each platform's own components |
| Look | The same on every device | Follows each platform more closely |
| Shared skills | Fewer teams know Dart | Overlaps with web development |
| Also runs on | Web and desktop | Web, with additional tools |

## Design and feel
Flutter draws every button and list itself. Your app looks the same on all phones, which is useful when you want a distinctive, branded design with a lot of animation.

React Native uses the real buttons, switches and text fields of each phone. The app tends to feel familiar to iPhone and Android users without extra effort, and it picks up some system changes automatically.

## Performance
For typical business apps, users will not see a difference. Both handle long lists, forms and smooth transitions well when built carefully. If your app has unusual needs, such as live video effects, build a small test of that one feature in your preferred framework before you commit.

## Hiring and long-term care
This is where the decision often becomes easy. JavaScript is one of the most widely used programming languages, and a team that builds your website in React can share knowledge, and sometimes code, with a React Native app. Dart is pleasant and quick to learn, but there are fewer specialists.

Think about who will maintain the app in a few years, not only who will build it.

## Which one should you choose?
Choose **React Native** if:

- You already have a React website or JavaScript developers
- You want the app to follow each platform's usual look
- You plan to share logic between web and mobile

Choose **Flutter** if:

- Your design is highly custom and should look identical everywhere
- You may want a desktop version from the same code
- Your chosen team has strong Flutter experience

## What matters more than the framework
A clear scope, good design, a fast server and proper testing decide whether people keep your app. A skilled team using either framework will do better than an average team using the "right" one. Ask any partner to show how they test on real devices and how they handle updates after launch.

If you are still deciding whether to share code at all, start with [native vs cross-platform apps](/blog/native-vs-cross-platform-apps).
`,
    faqs: [
      { question: "Is Flutter or React Native cheaper?", answer: "The cost is usually similar. The team's experience with the framework has a bigger effect on the price than the framework itself." },
      { question: "Can both use the camera, GPS and notifications?", answer: "Yes. Both offer well-supported packages for common device features, and native code can be added for anything unusual." },
      { question: "Can we switch from one to the other later?", answer: "The app would need to be rebuilt, although your server, design and content can stay. It is better to choose carefully and stay with one." },
    ],
  },
  {
    slug: "website-vs-web-application",
    title: "Website vs Web Application: What Is the Difference?",
    description:
      "What is the difference between a website and a web application? Simple definitions, examples, cost factors and a checklist to see which one you need.",
    category: "Web & Mobile",
    imageAlt: "Illustration of an informational web page beside an interactive application screen",
    relatedServices: ["website-development", "web-application-development"],
    takeaways: [
      "A website informs people. A web application lets them do something.",
      "Many businesses need both, joined by one login or one brand.",
      "Naming the right one gives you more accurate quotes.",
    ],
    content: `
The two terms are often mixed up, and it causes real trouble. A company asks for "a website", receives a quote, and later discovers it wanted customers to log in, upload documents and pay invoices. That is a different kind of project.

## Simple definitions
A **website** presents information. Visitors read, look and get in touch. Examples are a company site, a restaurant menu or a blog.

A **web application** lets people complete tasks and saves the results. Examples are online banking, a booking system or a project management tool. It runs in the browser, but it behaves like software.

## Comparison
| | Website | Web application |
| --- | --- | --- |
| Main purpose | Inform and persuade | Help people complete tasks |
| Login | Rarely needed | Usually needed |
| Data | Mostly the same for everyone | Different for each user |
| Main measure | Visits and enquiries | Tasks completed |
| Search engines | Very important | Less important behind a login |
| Testing | Layout, speed, content | All of that, plus rules, permissions and security |

## Why the difference affects cost
A website of ten pages has ten things to check. A web application with three user roles has many more, because each role sees different screens and may do different things at different times. There is also data to protect, back up and move when things change.

Neither is better. Paying for a web application when you need a website wastes money, and squeezing an application into a website builder leads to workarounds.

## Which do you need?
You probably need a **website** if you want to:

- Explain what you do and be found on Google
- Show your work, team and prices
- Receive enquiries by form, phone or WhatsApp

You probably need a **web application** if you want people to:

- Have an account with their own information
- Book, order, approve, upload or track something
- See reports or work with the same data together

## Using both together
Most growing companies end up with both. The public website brings in visitors and explains the offer. The application serves customers after they sign in. Keep the brand and navigation consistent so that it feels like one company, but build them so that each can change without breaking the other.

## Starting small
If you are not sure, begin with the website and one useful interactive part, such as a booking form or a quote calculator. Watch how people use it. Real behaviour will show you whether a full application is worth building.

When you are ready to describe it to a developer, our [requirements template](/blog/how-to-write-software-requirements) will help you explain exactly what each user should be able to do.
`,
    faqs: [
      { question: "Is an online store a website or a web application?", answer: "It is a mixture. Product pages work like a website, while the basket, checkout and customer accounts work like an application." },
      { question: "Does a web application work on phones?", answer: "Yes, if it is designed for small screens. People open it in the browser and do not need to install anything." },
      { question: "Can a website be turned into a web application later?", answer: "Often, yes. If you expect this, tell your developer early so that the technology and structure leave room for it." },
    ],
  },
  {
    slug: "wordpress-vs-custom-website",
    title: "WordPress vs Custom Website: Which Is Better for Your Business?",
    metaTitle: "WordPress vs Custom Website: Which Is Better for Business?",
    description:
      "WordPress or a custom-built website? An honest comparison of cost, speed, security, SEO and editing, plus clear advice on when to choose each one.",
    category: "Web & Mobile",
    imageAlt: "Illustration comparing a template-based website with a custom-built website",
    relatedServices: ["website-development", "seo-digital-marketing"],
    takeaways: [
      "WordPress is a strong choice for content sites with a modest budget.",
      "Custom sites win on speed, control and unusual features.",
      "A headless setup combines easy editing with a fast custom front end.",
    ],
    content: `
WordPress runs a very large share of the world's websites, and there are good reasons for that. It is also blamed for slow, hacked sites, and there are reasons for that too. The right choice depends on what your site has to do and who will look after it.

## What each option means
With **WordPress**, you install a ready-made system, choose or design a theme, and add features with plugins.

With a **custom website**, developers build the pages with a modern framework such as Next.js. You get only the code you need, and content can be edited through a separate editing tool.

## Comparison
| | WordPress | Custom website |
| --- | --- | --- |
| Upfront cost | Lower | Higher |
| Launch | Faster | Slower |
| Editing content | Built in | Needs a content system added |
| Speed | Depends on theme and plugins | Fast when built well |
| Security work | Regular updates of core, theme and plugins | Fewer moving parts, still needs updates |
| Unusual features | Limited by plugins, or custom code | Built to fit |

## When WordPress is the right choice
- You publish articles often and want to edit everything yourself
- Your needs are common: pages, blog, contact forms, a small shop
- You want to start quickly on a modest budget

Choose a light theme, install few plugins and keep everything updated. Most WordPress problems come from abandoned plugins and missing updates, not from WordPress itself.

## When a custom site is worth it
- Speed and design are central to how you win customers
- You need calculators, portals or links to internal systems
- You have grown tired of plugins that conflict with each other
- Security rules in your industry are strict

## What about SEO?
Google does not favour one over the other. It looks at useful content, clear structure, speed and a good experience on phones. WordPress makes the basics simple with a plugin. A custom site gives finer control and is often faster. Either can rank well, and either can fail if the content is thin. See our [technical SEO checklist](/blog/technical-seo-checklist-for-business-websites) for the details that matter on both.

## The headless option
You can also combine them. In a headless setup, your team writes in a familiar editor, while visitors see a fast, custom-built site that reads the content through an API. It costs more than a standard theme, but suits companies that publish a lot and care about performance.

## Think about the next three years
Compare the total, not just the first invoice. Include premium plugins, updates, security care and the time your team loses to workarounds. A cheap site that needs a rebuild after eighteen months was not cheap.

If your site is mainly pages and posts, begin with WordPress and do it properly. If it is a tool that customers rely on, custom work will serve you better.
`,
    faqs: [
      { question: "Is WordPress secure?", answer: "It can be. Keep the core, theme and plugins updated, remove what you do not use, use strong passwords with two-step sign-in, and keep backups." },
      { question: "Can I move from WordPress to a custom website?", answer: "Yes. Content can be exported and imported. Keep the same page addresses or redirect the old ones so that you do not lose search rankings." },
      { question: "Can I edit a custom website myself?", answer: "Yes, if a content management system is included. Ask for it at the start and try the editing screen before you approve it." },
    ],
  },
  {
    slug: "ui-ux-design-process",
    title: "The UI/UX Design Process: What Happens Before the Code",
    metaTitle: "UI/UX Design Process: The Steps Before Any Code",
    description:
      "A clear walk through the UI/UX design process: research, user flows, wireframes, prototypes and testing. Learn what to expect and how to give useful feedback.",
    category: "Web & Mobile",
    imageAlt: "Illustration of wireframes turning into a finished app screen",
    relatedServices: ["ui-ux-design", "mobile-app-development"],
    takeaways: [
      "UX decides how a product works. UI decides how it looks and responds.",
      "Testing a prototype with a few real people prevents expensive changes later.",
      "Good feedback describes a problem, not a solution.",
    ],
    content: `
Design is sometimes treated as the decoration added at the end. In a well-run project it comes first, because it is the cheapest place to make mistakes. Moving a step in a prototype takes a few minutes. Moving it in finished software can take a week.

## UX and UI in one minute
**UX (user experience)** is how the product works: what steps people take, what they see first, and whether they reach their goal.

**UI (user interface)** is what they see and touch: colours, text, buttons, spacing and movement.

A beautiful screen with a confusing path is bad UX. A sensible path with cramped, unreadable screens is bad UI. You need both.

## Step 1: Understand people
The designer learns who will use the product and what gets in their way. This can be simple: a handful of conversations with customers, a look at support messages and an hour watching someone do the task today. The aim is to replace opinions with evidence.

## Step 2: Map the journey
Next comes a user flow, a simple diagram of the steps from start to finish. It exposes missing pieces early. What does a new user see when there is no data yet? What happens when a payment fails?

## Step 3: Draw wireframes
Wireframes are plain layouts without colour or images. They look unfinished on purpose, so that everyone talks about content and order instead of shades of blue.

## Step 4: Design the interface
Now the brand appears. The designer defines colours, type and reusable parts such as buttons, form fields and cards. Together these form a design system, which keeps the product consistent and makes development faster.

This is also the time for accessibility: readable contrast, large enough touch targets, and forms that work with a keyboard and a screen reader.

## Step 5: Build a prototype and test it
A prototype is a set of linked screens you can click through. Give it to a few people from your audience, ask them to complete a task, and stay quiet. Watching where they hesitate is more valuable than asking whether they like it.

## Step 6: Hand over and stay involved
Developers receive the screens, the rules for spacing and states, and the images. The designer should remain available, because questions always come up while building.

## How to give useful feedback
| Less useful | More useful |
| --- | --- |
| Make the button bigger | I did not notice the button |
| I don't like this page | I'm not sure what to do first on this page |
| Copy this competitor | Their checkout asks for less information |

Describe what you or your customers experienced and let the designer find the answer.

## How long does it take?
For a focused first version, two to six weeks is common. It depends on the number of screens and how quickly decisions are made. That time is usually recovered during development, because the team builds the right thing once. See [how long it takes to build an app](/blog/how-long-does-it-take-to-build-an-app) for the complete picture.
`,
    faqs: [
      { question: "Can we skip design and start coding?", answer: "For a small internal tool, a rough sketch may be enough. For anything customers will use, skipping design usually means paying to build some parts twice." },
      { question: "How many people do we need for testing?", answer: "Even a handful of people from your real audience will reveal the biggest problems. Several small rounds are better than one large one." },
      { question: "What is a design system?", answer: "It is a shared set of colours, text styles and reusable components with rules for using them. It keeps a product consistent as it grows." },
    ],
  },
  {
    slug: "shopify-vs-woocommerce",
    title: "Shopify vs WooCommerce vs Custom: Choosing an E-commerce Platform",
    metaTitle: "Shopify vs WooCommerce vs Custom Store: How to Choose",
    description:
      "Shopify, WooCommerce or a custom store? Compare cost, control, maintenance and growth, and find the e-commerce platform that fits your business.",
    category: "E-commerce",
    imageAlt: "Illustration of three online storefronts compared side by side",
    relatedServices: ["ecommerce-development", "website-development"],
    takeaways: [
      "Shopify is the simplest to run. WooCommerce gives more control on a smaller budget.",
      "Custom stores suit unusual products, pricing or very large catalogues.",
      "Compare the total yearly cost, including apps, plugins and payment fees.",
    ],
    content: `
An online store is hard to move once orders, customers and search rankings depend on it. A little time spent choosing the platform now can save a painful migration later.

## The three options
**Shopify** is a hosted service. You pay a monthly fee, and hosting, security and checkout are looked after for you.

**WooCommerce** is a free plugin that turns a WordPress site into a store. You arrange the hosting and updates, and you control everything.

**A custom store** is built for you, either completely or as a custom front end connected to a commerce system. The second approach is called headless commerce.

## Comparison
| | Shopify | WooCommerce | Custom |
| --- | --- | --- | --- |
| Setup | Fastest | Moderate | Slowest |
| Monthly cost | Subscription plus apps | Hosting plus paid plugins | Hosting plus maintenance |
| Technical work | Very little | Regular updates | Needs a development partner |
| Checkout control | Limited by plan | High | Complete |
| Best for | Selling quickly with little upkeep | Content-led shops and tight budgets | Unusual rules or scale |

## Look at the total cost
The subscription or the "free" plugin is only the beginning. Add up a full year of:

- Themes, apps and plugins
- Payment processing and any extra transaction fees
- Hosting and backups
- Developer time for changes and updates

Paid apps are easy to add and easy to forget. Review the list twice a year.

## When Shopify fits best
You sell physical products with normal prices and sizes, you want to start soon, and nobody on your team wants to manage servers. Check that your country, currency and preferred payment methods are supported before you decide.

## When WooCommerce fits best
You already use WordPress, content such as recipes or guides brings in your customers, or you need local payment and delivery options that have a WooCommerce plugin. Be ready to keep it updated, because a neglected store is a security risk.

## When custom is worth it
- Prices depend on size, material, contract or location
- Customers configure or design the product
- You sell to businesses with approvals, quotes and credit terms
- You must stay in step with a warehouse or ERP system in real time

Even then, avoid building everything. Use an established payment provider and an existing commerce engine where possible, and spend the custom budget on what makes your store different.

## Before you decide
1. Write down your five most important requirements.
2. Test each one on a trial version, including a real payment and a refund.
3. Ask how you would export products, customers and orders if you left.

If a platform fails on a requirement you cannot give up, remove it from the list, however popular it is. Once your store is running, the next job is [reducing abandoned carts](/blog/reduce-cart-abandonment).
`,
    faqs: [
      { question: "Which platform is best for SEO?", answer: "All three can rank well. Fast pages, clear categories, original product descriptions and good internal links matter more than the platform." },
      { question: "Can I move my store to another platform later?", answer: "Yes. Products and customers can usually be exported. Plan redirects from old addresses to new ones carefully to protect your search traffic." },
      { question: "What is headless commerce?", answer: "It separates the storefront customers see from the system that manages products and orders. It allows a faster, more flexible design but needs more development work." },
    ],
  },
  {
    slug: "reduce-cart-abandonment",
    title: "How to Reduce Cart Abandonment: 9 Checkout Fixes That Work",
    metaTitle: "How to Reduce Cart Abandonment: 9 Checkout Fixes",
    description:
      "Learn how to reduce cart abandonment with nine practical checkout fixes, from showing delivery costs early to guest checkout, plus how to measure the results.",
    category: "E-commerce",
    imageAlt: "Illustration of a shopping cart moving through a short, clear checkout",
    relatedServices: ["ecommerce-development", "ui-ux-design"],
    takeaways: [
      "Show the full price, including delivery, before checkout begins.",
      "Let people buy without creating an account.",
      "Change one thing at a time and measure each step of the checkout.",
    ],
    content: `
Some people who fill a cart were never going to buy today. They are comparing prices or saving ideas. You cannot win all of them. But many shoppers leave because something at checkout surprised, confused or worried them, and that you can fix. This is what checkout optimization means: small changes that raise your e-commerce conversion rate.

## 1. Show delivery costs early
An unexpected charge on the last page is one of the quickest ways to lose a sale. Show the delivery price, or the amount needed for free delivery, on the product page and in the cart.

## 2. Allow guest checkout
Do not force people to create an account before they pay. Offer it after the order, when the only thing missing is a password.

## 3. Ask for less
Look at every field and ask what you would do without it. Combine first and last name, hide the second address line, and fill in the city from the postcode where you can. Every field removed is one less reason to stop.

## 4. Offer the payment methods people expect
Preferences differ by country. Cards may be enough in one market, while wallets, bank transfer or cash on delivery matter in another. Look at what your customers ask for, then add the one or two that are missing.

## 5. Make it work on a phone
Complete a purchase on your own phone, using one hand and mobile data. Check that the number keypad opens for card numbers, buttons are easy to tap, and nothing covers the "pay" button.

## 6. Explain errors properly
"Invalid input" helps nobody. "The card number is missing one digit" does. Show the message beside the field, and never clear what the person has already typed.

## 7. Answer doubts at the right moment
People hesitate just before paying. Place short, honest answers near the button: when it will arrive, how returns work, and how to contact you. Do not use fake countdown timers or invented stock warnings. They damage trust.

## 8. Speed up every page
A slow checkout feels unsafe. Compress images, remove scripts you do not use, and check your [Core Web Vitals](/blog/improve-core-web-vitals).

## 9. Send a helpful reminder
If a shopper has given you an email address and agreed to receive messages, a polite reminder with the cart contents can bring them back. One or two messages are enough. Follow the privacy rules in the countries where you sell.

## Measure before and after
Set up your analytics so that you can see how many people pass each step:

1. View product
2. Add to cart
3. Begin checkout
4. Enter delivery details
5. Pay

The step with the largest drop is where to begin. Change one thing, wait until enough orders have passed to be meaningful, then compare. If you change five things together, you will not know which one helped.

## Where to begin
If you only have a day, do the first three. They need little development and affect every customer. If checkout itself cannot be changed enough, it may be time to compare [e-commerce platforms](/blog/shopify-vs-woocommerce).
`,
    faqs: [
      { question: "What is a cart abandonment rate?", answer: "It is the share of carts that do not become orders. Divide completed orders by carts created, subtract the result from one, and express it as a percentage." },
      { question: "Is a one-page checkout better?", answer: "Not always. A short, clear checkout works best, whether it has one page or three. Show progress and keep each step simple." },
      { question: "Should I offer a discount to people who leave?", answer: "Use it carefully. Regular discounts teach customers to abandon the cart and wait. Fix the causes first." },
    ],
  },
];
