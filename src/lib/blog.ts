export type Block =
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: readonly string[] }
  | { t: "ol"; items: readonly string[] }
  | { t: "code"; lang: string; code: string }
  | { t: "note"; text: string };

export type Category = "Tools" | "Deployment";

export interface Post {
  slug: string;
  title: string;
  /** short label used in footer/cards */
  short: string;
  description: string;
  date: string; // ISO yyyy-mm-dd
  category: Category;
  readMin: number;
  /** slug of the related tool, if any */
  tool?: string;
  keywords: readonly string[];
  body: readonly Block[];
}

export const POSTS: readonly Post[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "how-to-create-qr-code-for-free",
    title: "How to Create a QR Code for Free (URL, Wi-Fi, Email and vCard)",
    short: "Create a QR code",
    description:
      "Learn how to create a free QR code for a website, Wi-Fi network, email or contact card, which settings matter for scanning, and how to download it as a PNG.",
    date: "2026-09-29",
    category: "Tools",
    readMin: 5,
    tool: "qr-code-generator",
    keywords: ["QR code generator", "free QR code", "Wi-Fi QR code", "vCard QR code"],
    body: [
      { t: "p", text: "A QR code is a square barcode that a phone camera can read in a second. It can hold a web address, plain text, an email draft, Wi-Fi login details or a full contact card. You do not need an account or any software to make one. Here is how to do it properly so the code actually scans every time." },
      { t: "h2", text: "Step-by-step: create a QR code" },
      { t: "ol", items: [
        "Open the free QR Code Generator and choose the type: Text, Website URL, Email, Wi-Fi or Contact (vCard).",
        "Fill in the fields. For a website, you can type just the domain and https:// is added for you.",
        "Pick a size (200 to 500 px) and, if you like, custom colors.",
        "Click Generate QR Code and check the preview.",
        "Download the PNG and test it with your phone before printing or sharing.",
      ] },
      { t: "h2", text: "Which QR code type should you use?" },
      { t: "h3", text: "Website URL" },
      { t: "p", text: "Best for menus, portfolios, landing pages and social profiles. Use the final URL, not a redirect, and prefer https." },
      { t: "h3", text: "Wi-Fi" },
      { t: "p", text: "Guests scan and connect without typing a password. The code stores the network name, password and security type in a standard format that both Android and iPhone understand:" },
      { t: "code", lang: "text", code: "WIFI:T:WPA;S:MyNetwork;P:MyPassword;;" },
      { t: "h3", text: "Email and vCard" },
      { t: "p", text: "An email QR code opens a draft with the address, subject and message already filled. A vCard QR code lets people save your name, phone number, email, website and company in one scan, which is handy on business cards." },
      { t: "h2", text: "Tips so your QR code always scans" },
      { t: "ul", items: [
        "Keep strong contrast. Dark code on a light background is the safest combination. Avoid light-on-dark or low-contrast colors.",
        "Leave a blank margin around the code (the quiet zone). Do not crop it tightly.",
        "Do not print it too small. About 2 x 2 cm is a practical minimum for most print uses.",
        "Shorter content makes a simpler code that scans faster. Very long text creates a dense pattern.",
        "Always test on at least two phones before printing hundreds of copies.",
      ] },
      { t: "h2", text: "Static vs dynamic QR codes" },
      { t: "p", text: "The codes made here are static: the information is written directly into the image, so they never expire and need no subscription. The trade-off is that you cannot change the destination later. If you need to edit the link after printing, use a short link that you control and put that in the code." },
      { t: "h2", text: "Is it private?" },
      { t: "p", text: "Yes. The QR code is generated in your browser, so the text, Wi-Fi password or contact details you enter are not uploaded to a server." },
      { t: "note", text: "Never put sensitive secrets in a QR code that you will display publicly. Anyone who scans it can read the content." },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: "convert-json-to-excel-online",
    title: "How to Convert JSON to Excel (XLSX) Online, Step by Step",
    short: "JSON to Excel",
    description:
      "Convert JSON to an Excel spreadsheet in your browser. Learn how nested objects and arrays are flattened, how to fix common JSON errors, and Excel limits to know.",
    date: "2026-09-29",
    category: "Tools",
    readMin: 6,
    tool: "json-to-excel",
    keywords: ["JSON to Excel", "JSON to XLSX", "convert JSON to spreadsheet", "validate JSON"],
    body: [
      { t: "p", text: "JSON is how websites and APIs exchange data. Excel is where most people want to read, sort and analyse it. Converting one to the other turns each object into a row and each key into a column." },
      { t: "h2", text: "Convert JSON to Excel in 5 steps" },
      { t: "ol", items: [
        "Copy your JSON, from an API response, a file or a database export.",
        "Paste it into the JSON to Excel Converter.",
        "Click Validate JSON. The tool tells you if something is wrong and shows a preview table.",
        "Check that the columns look right.",
        "Click Convert to Excel and download the .xlsx file.",
      ] },
      { t: "h2", text: "What JSON shape works best?" },
      { t: "p", text: "The cleanest results come from an array of objects that share the same keys:" },
      { t: "code", lang: "json", code: `[
  { "name": "Atal", "city": "Jaipur" },
  { "name": "Rahul", "city": "Delhi" }
]` },
      { t: "p", text: "This becomes a two-column sheet with a header row (name, city) and two data rows. A single object becomes a one-row sheet." },
      { t: "h2", text: "Nested objects and arrays" },
      { t: "p", text: "Spreadsheets are flat, so nested data has to be flattened. Nested objects turn into dotted column names. For example, { \"address\": { \"city\": \"Jaipur\" } } becomes a column called address.city. Arrays inside a record are joined into one cell, separated by commas." },
      { t: "h2", text: "Fixing common JSON errors" },
      { t: "ul", items: [
        "Trailing commas: remove the comma after the last item in an object or array.",
        "Single quotes: JSON requires double quotes around keys and strings.",
        "Unquoted keys: { name: \"A\" } is JavaScript, not JSON. Write { \"name\": \"A\" }.",
        "Comments: JSON does not allow // or /* */ comments.",
        "Multiple objects pasted one after another: wrap them in [ ] and separate them with commas.",
      ] },
      { t: "h2", text: "Excel limits to know" },
      { t: "p", text: "An Excel worksheet holds up to 1,048,576 rows and a single cell can contain up to 32,767 characters. For very large datasets, split the JSON into smaller files or use a database export instead." },
      { t: "h2", text: "Other ways to do it" },
      { t: "p", text: "Excel can import JSON itself through Data > Get Data > From File > From JSON (Power Query). It is powerful, but slower for a quick one-off conversion, which is where a browser tool is handy." },
      { t: "h2", text: "Is my data safe?" },
      { t: "p", text: "The conversion happens inside your browser. Your JSON is not sent to a server, so it is fine to use with private data, though you should still avoid pasting secrets like API keys." },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: "remove-watermark-from-pdf",
    title: "Can You Remove a Watermark from a PDF? What Works and What Doesn't",
    short: "Remove PDF watermark",
    description:
      "An honest guide to removing watermarks from PDF files: annotation vs flattened watermarks, what a browser tool can do, legal points, and better alternatives.",
    date: "2026-09-29",
    category: "Tools",
    readMin: 5,
    tool: "pdf-watermark-remover",
    keywords: ["remove watermark from PDF", "PDF watermark remover", "PDF annotations", "clean PDF"],
    body: [
      { t: "p", text: "Everyone searching for a PDF watermark remover wants a one-click fix. The truth is that whether a watermark can be removed depends on how it was added to the file." },
      { t: "h2", text: "How watermarks are stored in PDFs" },
      { t: "ul", items: [
        "Annotation or separate object: the watermark sits on top of the page as its own item. It can be removed cleanly without touching the page content.",
        "Page-content watermark: it is drawn into the page itself, often by the same code that draws your text and images. Removing it means editing the content, which is not reliably possible automatically.",
        "Flattened or scanned: the watermark is part of an image. It cannot be removed without redrawing the image.",
      ] },
      { t: "h2", text: "What the free PDF tool does" },
      { t: "p", text: "The PDF Watermark Remover on this site works locally in your browser. It removes watermarks stored as PDF annotations and can also clear document metadata such as title, author and producer. If your watermark is baked into the page, the tool tells you that nothing was found instead of pretending to succeed." },
      { t: "h2", text: "Steps" },
      { t: "ol", items: [
        "Open the tool and select your PDF (up to 50 MB).",
        "Choose whether to clear metadata as well.",
        "Click Remove Watermark.",
        "If annotation watermarks were found, download the cleaned PDF.",
      ] },
      { t: "h2", text: "Better options when the tool finds nothing" },
      { t: "ul", items: [
        "Ask the source for a clean copy. This is usually the fastest and most reliable route.",
        "Re-export from the original document (Word, Google Docs, design file) without the watermark.",
        "If the watermark was added with Adobe Acrobat's watermark feature, Acrobat can remove it through Edit PDF > Watermark > Remove.",
        "For scanned pages, image editing software is the only realistic option.",
      ] },
      { t: "h2", text: "Only edit files you have the right to edit" },
      { t: "note", text: "Watermarks often exist to protect ownership or show a draft status. Removing them from documents you do not own or have permission to modify may breach copyright or licensing terms. Use the tool on your own files." },
      { t: "h2", text: "Password-protected PDFs" },
      { t: "p", text: "Encrypted PDFs are not supported. Remove the password in a PDF viewer first if you are authorised to do so." },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: "vs-code-git-github-setup",
    title: "VS Code + Git + GitHub Setup for Beginners (Push Your First Project)",
    short: "VS Code, Git & GitHub",
    description:
      "Set up VS Code, Git and GitHub from scratch: install tools, create a repository, make your first commit and push. The workflow every web developer uses daily.",
    date: "2026-09-29",
    category: "Deployment",
    readMin: 8,
    keywords: ["VS Code setup", "Git and GitHub for beginners", "git push first project", "web developer workflow"],
    body: [
      { t: "p", text: "Every deployment guide on this site starts with the same three tools: VS Code to write code, Git to track changes and GitHub to store the project online. Once your code is on GitHub, hosts like Vercel and Hostinger can deploy it automatically." },
      { t: "h2", text: "1. Install the tools" },
      { t: "ul", items: [
        "Node.js (LTS version) from nodejs.org. It gives you node and npm.",
        "Git from git-scm.com.",
        "Visual Studio Code from code.visualstudio.com.",
      ] },
      { t: "p", text: "Check everything in a terminal:" },
      { t: "code", lang: "bash", code: `node -v
npm -v
git --version` },
      { t: "h2", text: "2. Useful VS Code extensions" },
      { t: "ul", items: [
        "ESLint: highlights code problems while you type.",
        "Prettier: formats code automatically on save.",
        "Tailwind CSS IntelliSense: class-name suggestions if you use Tailwind.",
        "GitHub Pull Requests: manage GitHub from inside the editor.",
      ] },
      { t: "h2", text: "3. Tell Git who you are (one time)" },
      { t: "code", lang: "bash", code: `git config --global user.name "Your Name"
git config --global user.email "you@example.com"` },
      { t: "h2", text: "4. Create a GitHub repository" },
      { t: "p", text: "Sign in to github.com, click New repository, give it a name and create it. Leave it empty; do not add a README, because you will push your existing project." },
      { t: "h2", text: "5. Add a .gitignore" },
      { t: "p", text: "Before your first commit, make sure secrets and heavy folders are excluded. In a Next.js or Node project, your .gitignore should contain at least:" },
      { t: "code", lang: "text", code: `node_modules
.next
.env
.env.local` },
      { t: "h2", text: "6. First commit and push" },
      { t: "p", text: "Open the project folder in VS Code, then run these in the integrated terminal (Ctrl + `):" },
      { t: "code", lang: "bash", code: `git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main` },
      { t: "p", text: "The first push opens a browser window to sign in to GitHub. Refresh the repository page and your files are there." },
      { t: "h2", text: "7. The daily workflow" },
      { t: "code", lang: "bash", code: `git status                  # what changed?
git add .                   # stage changes
git commit -m "Add blog page"
git push                    # send to GitHub` },
      { t: "p", text: "You can do the same from the Source Control panel in VS Code without typing commands." },
      { t: "h2", text: "8. Branches (safe experiments)" },
      { t: "code", lang: "bash", code: `git checkout -b feature/new-tool   # create and switch
# ...work and commit...
git push -u origin feature/new-tool` },
      { t: "p", text: "Then open a Pull Request on GitHub and merge it into main when it is ready. Vercel can build a preview link for every branch, which is covered in the Vercel guide." },
      { t: "note", text: "Never commit passwords, API keys or .env files. If you do it by accident, rotate the key immediately; deleting the file later does not remove it from Git history." },
      { t: "h2", text: "Next steps" },
      { t: "p", text: "With your project on GitHub, follow the guide to deploy on Vercel (best for Next.js) or on Hostinger (WordPress, static files and Node.js apps)." },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: "deploy-nextjs-on-vercel",
    title: "How to Deploy a Next.js Website on Vercel from GitHub (Free Steps)",
    short: "Deploy on Vercel",
    description:
      "Deploy a Next.js site on Vercel from GitHub in minutes: import the repo, add environment variables, connect a custom domain, and understand preview vs production deployments.",
    date: "2026-09-29",
    category: "Deployment",
    readMin: 7,
    keywords: ["deploy Next.js on Vercel", "Vercel custom domain", "Vercel GitHub deployment", "Next.js hosting"],
    body: [
      { t: "p", text: "Vercel is made by the team behind Next.js, so a Next.js project deploys with almost no configuration. Every push to GitHub becomes a new deployment." },
      { t: "h2", text: "Before you start" },
      { t: "ul", items: [
        "Your project is on GitHub (see the VS Code + Git + GitHub guide).",
        "npm run build works on your own computer without errors.",
        "Secrets are in .env.local, not in the code.",
      ] },
      { t: "h2", text: "Deploy in 6 steps" },
      { t: "ol", items: [
        "Go to vercel.com and sign up with your GitHub account.",
        "Click Add New > Project and select Import Git Repository.",
        "Choose your repository. If it is missing, allow Vercel access to it in the GitHub permissions popup.",
        "Vercel detects Next.js automatically. Leave the build settings as they are.",
        "Open Environment Variables and add the values from your .env.local (for this site: NEXT_PUBLIC_ADSENSE_CLIENT, NEXT_PUBLIC_EMAIL, NEXT_PUBLIC_WHATSAPP and so on).",
        "Click Deploy. After a minute you get a your-project.vercel.app URL.",
      ] },
      { t: "h2", text: "Production vs preview deployments" },
      { t: "p", text: "Pushes to your main branch update the live production site. Pushes to any other branch or a pull request create a separate preview URL, so you can test changes before they go live." },
      { t: "h2", text: "Connect your custom domain" },
      { t: "ol", items: [
        "In the project, open Settings > Domains and add atalrawat.in (and www.atalrawat.in).",
        "Vercel shows the DNS records to add. Copy exactly what it shows.",
        "Log in to the place where you bought the domain (for example Hostinger) and open its DNS zone editor.",
        "Add the records Vercel asks for, usually an A record for the root domain and a CNAME record for www.",
        "Wait for DNS to update (minutes to a few hours). Vercel issues the HTTPS certificate automatically.",
      ] },
      { t: "note", text: "If you bought your domain on Hostinger but host the site on Vercel, you only change DNS records in hPanel. You do not need a Hostinger hosting plan for that." },
      { t: "h2", text: "After deploying: SEO checklist" },
      { t: "ul", items: [
        "Open https://your-domain/sitemap.xml and /robots.txt to confirm they load.",
        "Add the site in Google Search Console and submit the sitemap.",
        "Set the canonical domain (with or without www) and redirect the other one.",
        "Run PageSpeed Insights and fix any red items.",
      ] },
      { t: "h2", text: "Vercel Hobby plan and commercial sites" },
      { t: "p", text: "Vercel's free Hobby plan is intended for personal, non-commercial projects. A business website, client work or a site that shows ads may need a paid plan, so read Vercel's current terms before you rely on Hobby for production. If you would rather keep costs fixed, Hostinger's Node.js hosting is an alternative (see the Hostinger guide)." },
      { t: "h2", text: "Troubleshooting" },
      { t: "ul", items: [
        "Build fails on Vercel but works locally: read the build log, most often a TypeScript error or a missing environment variable.",
        "Changes not visible: confirm the push reached the main branch and the latest deployment is marked Ready.",
        "Domain shows an error: recheck that the DNS records match Vercel's Domains page exactly.",
      ] },
    ],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: "deploy-website-on-hostinger",
    title: "How to Deploy a Website on Hostinger: WordPress, Static Files and Next.js",
    short: "Deploy on Hostinger",
    description:
      "Step-by-step Hostinger deployment guide: install WordPress, upload static HTML with File Manager, or deploy a Next.js Node.js app from GitHub with hPanel.",
    date: "2026-09-29",
    category: "Deployment",
    readMin: 9,
    keywords: ["deploy on Hostinger", "Hostinger Next.js", "Hostinger hPanel GitHub", "Hostinger WordPress setup"],
    body: [
      { t: "p", text: "Hostinger supports three common ways to publish a website, and the right one depends on what you built. This guide covers all three." },
      { t: "h2", text: "Which method should you use?" },
      { t: "ul", items: [
        "WordPress site or online store: use the one-click WordPress installer.",
        "Plain HTML, CSS and JavaScript (like the original atalrawat.in tools): upload the files to public_html.",
        "Next.js or another Node.js app: deploy through hPanel's Node.js Apps feature, directly from GitHub.",
      ] },
      { t: "h2", text: "Method 1: WordPress" },
      { t: "ol", items: [
        "Log in to hPanel and go to Websites > Add Website.",
        "Choose WordPress and follow the setup wizard (site name, admin email and password).",
        "Connect your domain, then open the WordPress dashboard at yourdomain.com/wp-admin.",
        "Install a lightweight theme, set permalinks to Post name, and enable SSL from the SSL section of hPanel.",
      ] },
      { t: "p", text: "This is the setup used for stores like goviira.com: WooCommerce, payment gateways and order workflows on top of a fast, clean theme." },
      { t: "h2", text: "Method 2: Static HTML files" },
      { t: "ol", items: [
        "In hPanel, open File Manager for your domain.",
        "Go into the public_html folder.",
        "Upload your files (index.html, css, js folders). Uploading a zip and extracting it is faster.",
        "Open your domain. index.html loads automatically.",
      ] },
      { t: "p", text: "For clean URLs on Apache hosting, use an .htaccess file with rewrite rules, as in the original version of this site. You can also upload via FTP: hPanel > Files > FTP Accounts shows the host, username and password." },
      { t: "h2", text: "Method 3: Next.js from GitHub (Node.js Apps)" },
      { t: "p", text: "Hostinger's Node.js Apps feature builds and runs your app for you. It is available on plans that include Node.js hosting, so check your plan in hPanel first." },
      { t: "ol", items: [
        "Push your project to GitHub.",
        "In hPanel, open Websites > Add Website and choose Node.js Apps.",
        "Select Import Git Repository and click Connect with GitHub. Install the Hostinger GitHub App and choose the repository.",
        "Review the auto-detected settings: framework (Next.js), branch, Node version, build command and output directory.",
        "Add your environment variables in the app settings, then click Deploy.",
      ] },
      { t: "p", text: "After the first deployment, every push to the connected branch triggers a new build automatically. You can also upload a zip of the project (without node_modules and .git) instead of using GitHub." },
      { t: "h3", text: "Next.js notes for Hostinger" },
      { t: "ul", items: [
        "Hostinger runs Next.js in server mode, so server features (API routes, redirects, middleware) work.",
        "Keep the config file named next.config.js, next.config.mjs or next.config.ts. A TypeScript config needs Next.js 15 or newer, and unsupported names such as next.config.cjs are silently ignored.",
        "Keep the output directory as .next.",
        "Setting output: 'export' has no effect on Node.js Apps. If you want plain static hosting, build the export on your computer and upload the generated files to public_html instead.",
      ] },
      { t: "h3", text: "Static export alternative" },
      { t: "p", text: "For shared hosting without Node.js, set output: 'export' in your Next.js config, run npm run build and upload the out folder contents to public_html. Static export does not support features that need a server, such as redirects and headers in next.config, so handle them in .htaccess." },
      { t: "h2", text: "Connect your domain and SSL" },
      { t: "ul", items: [
        "If the domain is registered at Hostinger and the site is hosted there, it is usually connected during setup.",
        "Enable the free SSL certificate in hPanel > Security > SSL and force HTTPS.",
        "Pick one canonical version (with or without www) and redirect the other.",
      ] },
      { t: "h2", text: "Hostinger or Vercel?" },
      { t: "p", text: "Use Hostinger for WordPress and static sites, and when you want everything (domain, email, hosting) in one place. Use Vercel for Next.js when you want instant preview links for each branch. You can mix them: WordPress projects on Hostinger and the Next.js portfolio on Vercel or Hostinger Node.js Apps." },
      { t: "h2", text: "Before you go live" },
      { t: "ul", items: [
        "Test every page on mobile.",
        "Check sitemap.xml and robots.txt load.",
        "Submit the sitemap in Google Search Console.",
        "Keep a backup before major changes.",
      ] },
    ],
  },
] as const;

export const getPost = (slug: string): Post | undefined => POSTS.find((p) => p.slug === slug);
export const postsByTool = (tool: string): readonly Post[] => POSTS.filter((p) => p.tool === tool);
export const fmtDate = (iso: string): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
