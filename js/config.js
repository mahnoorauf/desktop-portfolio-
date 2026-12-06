/* =========================================================
   EDIT EVERYTHING ABOUT YOUR SITE HERE.
   Text, links, folders and files all live in this one file.
   ========================================================= */

window.SITE = {
  name: "Mahnoor",
  fullName: "Mahnoor Rauf",
  subtitle: "Data Science @ FAST-NUCES · NLP & LLM systems",
  avatar: "assets/cat.jpg",            // your cat 🐱
  resume: "assets/Mahnoor_Rauf_Resume.pdf",
  email: "mahnooorsmail@gmail.com",
  github: "https://github.com/mahnoorauf",
  linkedin: "https://linkedin.com/in/mahnoor-rauf-572891347",
  preply: "https://preply.com/",       // TODO: your Preply tutor profile link

  /* The light "About me" window that opens first */
  about: [
    `Hiii! I'm Mahnoor. I'm a final-year Data Science student at <b>FAST-NUCES Lahore</b> (class of '27), where I spend most of my time convincing LLMs to behave. NLP, RAG, and agentic / multi-agent systems are my thing.`,
    `This summer I was an <b>AI Software Engineer intern at Khaldun Systems</b>, evaluating a legal RAG system. That means a lot of asking "okay, but is this answer actually <i>right</i>?" 🔍`,
    `When I'm not teaching models, I'm teaching humans. I'm a 5-star Super Tutor on <a href="{preply}" target="_blank" rel="noopener">Preply</a> with 800+ lessons of maths and stats for students in 7+ countries.`,
    `Currently learning French (lentement mais sûrement 🇫🇷) and being supervised by my cat, who is the real face of this website.`,
    `Poke around the folders, or <a href="mailto:{email}">email me</a> if you want to talk about LLMs, evals, statistics, or the cat!`
  ],

  /* Desktop folders, shown on the right. Each item opens in a window.
     type: "text" (dark note window), "image", or "link" (opens a URL) */
  folders: [
    {
      name: "Projects",
      items: [
        {
          name: "PhishGuard AI.txt", type: "text",
          body: `<p>A phishing detector for emails and URLs trained on ~17K de-duplicated emails. The best model (TF-IDF + Logistic Regression) reaches <b>F1 0.84, AUC 0.95</b>, with an optional fine-tuned <b>DistilBERT</b>.</p>
                 <p>The best part wasn't the score. The models were quietly cheating at first: 4.6% of emails leaked between train and test, and they learned to spot the <i>source corpus</i> instead of phishing. I fixed both and kept the honest numbers.</p>
                 <p class="tags">NLP · scikit-learn · Transformers · Cybersecurity · Streamlit</p>`,
          link: "https://github.com/mahnoorauf/phishguard-ai"
        },
        {
          name: "Drug-Disease KG.txt", type: "text",
          body: `<p>A <b>RAG pipeline over a drug–disease knowledge graph</b>. Ask a question in plain English, get answers grounded in graph facts.</p>
                 <p class="tags">LangChain · Mistral 7B · Neo4j · FastAPI</p>`,
          link: "{github}"
        },
        {
          name: "PixelGate.txt", type: "text",
          body: `<p><b>Work in progress 🚧.</b> A visual regression-testing quality gate for image-generation pipelines, running on pull requests so bad outputs get caught before they ship.</p>
                 <p>Built to be a tool other developers actually use.</p>
                 <p class="tags">GenAI · CI/CD · GitHub Actions</p>`,
          link: "{github}"
        },
        {
          name: "Job Market Analyzer.txt", type: "text",
          body: `<p><b>Pakistan Job Market Analyzer</b>: a Random Forest model plus <b>Llama 3.1 (via Groq)</b> for insights into Pakistan's job market, wrapped in a Streamlit app.</p>
                 <p class="tags">ML · LLMs · Groq · Streamlit</p>`,
          link: "https://github.com/mahnoorauf/Pakistan-Job-Market-Analyzer"
        },
        {
          name: "DocCluster AI.txt", type: "text",
          body: `<p>Upload a pile of PDFs and they sort themselves. Sentence-transformer embeddings and <b>K-Means</b> group documents by meaning.</p>
                 <p class="tags">Unsupervised ML · Embeddings · Data Mining</p>`,
          link: "https://github.com/mahnoorauf/doccluster-ai"
        },
        {
          name: "Marketing Data Warehouse.txt", type: "text",
          body: `<p>A <b>star-schema PostgreSQL warehouse</b> for digital marketing analytics, with ETL pipelines, Zameen.com scraping, and Power BI dashboards on top.</p>
                 <p class="tags">PostgreSQL · ETL · Power BI · Web scraping</p>`,
          link: "{github}"
        },
        {
          name: "Shaky-Cam Tracker.txt", type: "text",
          body: `<p>Object tracking that keeps working when the camera won't sit still. Uses a <b>physics-informed neural network (PINN)</b> with the Amplifying Sine Unit activation.</p>
                 <p class="tags">Deep Learning · PINNs · Computer Vision</p>`,
          link: "{github}"
        },
        {
          name: "TailorTrack.txt", type: "text",
          body: `<p>A web app built for my Web Programming course.</p>
                 <p class="tags">Web Development</p>`,
          link: "{github}"
        },
        {
          name: "Event Manager.txt", type: "text",
          body: `<p>An event management system built for my Web Programming course.</p>
                 <p class="tags">Web Development</p>`,
          link: "{github}"
        }
      ]
    },
    {
      name: "Experience",
      items: [
        {
          name: "Khaldun Systems.txt", type: "text",
          body: `<p><b>AI Software Engineer Intern</b> · Jul – Aug 2026 · Hybrid</p>
                 <p>Worked on AI evaluation for a <b>legal RAG system</b>, measuring whether retrieved context and generated answers were actually correct and grounded.</p>`
        },
        {
          name: "Preply Tutor.txt", type: "text",
          body: `<p><b>Independent Tutor · 5★ Super Tutor</b> · 4+ years</p>
                 <p>800+ lessons and 50+ students across 7+ countries. I teach mathematics and statistics, and I also tutor data science and machine learning students.</p>`,
          link: "{preply}"
        },
        {
          name: "FAST-NUCES.txt", type: "text",
          body: `<p><b>BS Data Science</b> · FAST-NUCES Lahore · Class of 2027</p>
                 <p>Focus: NLP, LLM systems, and agentic / multi-agent orchestration.</p>`
        }
      ]
    },
    {
      name: "Fun",
      items: [
        { name: "my-cat.jpg", type: "image", src: "assets/cat.jpg" },
        {
          name: "French.txt", type: "text",
          body: `<p>Je suis en train d'apprendre le français. 🥐</p>
                 <p>Progress report: lentement mais sûrement (slowly but surely). Feel free to say bonjour.</p>`
        },
        {
          name: "Dreams.txt", type: "text",
          body: `<p>I'm weirdly into dream symbolism. Tell me your strangest dream and I'll tell you what it (probably doesn't) mean. 🌙</p>`
        }
      ]
    }
  ],

  /* Little yellow Notes app in the dock */
  notes: {
    title: "currently...",
    lines: [
      "🛠️ building PixelGate",
      "🤖 deep in LLM evals + agents",
      "🇫🇷 learning French",
      "🌍 open to remote internships / roles",
      "🐱 being judged by my cat"
    ]
  }
};
