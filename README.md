<div align="center">

# Karan's Portfolio

**A portfolio that works like a Mac desktop.**<br>
Open folders, drag windows around, search with Spotlight, or explore it all from the terminal.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-0EA5E9?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

### [View the live site](https://portfolio-teal-phi-17.vercel.app)

<a href="https://portfolio-teal-phi-17.vercel.app">
  <img src="public/images/og.jpg" alt="The portfolio desktop, with project folders, a dock and an aurora wallpaper" width="800">
</a>

</div>

## Features

- **Real windows:** drag, minimize, go full screen, and close with Esc.
- **Spotlight search:** press Ctrl/Cmd + K to find any project, skill, link or resume.
- **Working terminal:** with command history and Tab completion.
- **Live wallpapers:** Aurora and Ferrofluid run on WebGL, and your choice is remembered.
- **Finder, Gallery, Blog, Contact and Resume apps:** all open from the dock or the menu bar.
- **Made for phones too:** small screens get a home screen with full-screen apps.
- **Reduced motion:** window animations and live wallpapers switch off for visitors who ask for less motion.

## Projects inside

| Project | Built with | Links |
| --- | --- | --- |
| Hybrid ATS Resume Reviewer | Next.js, FastAPI, LangChain, Gemini | [Live](https://mainer-opal.vercel.app/) · [Code](https://github.com/KTG084/Mainer) |
| Media Upload Platform | Next.js, ImageKit, NextAuth | [Live](https://authentication-nexr-js.vercel.app/) · [Code](https://github.com/KTG084/Authentication-NexrJS) |
| Multimodal RAG Chatbot | FastAPI, LangChain, Pinecone, GPT-4o | [Code](https://github.com/KTG084/multimodalRAG) |
| Gamified Leaderboard | Next.js, MongoDB, Prisma | [Live](https://3wproject.vercel.app/) |
| Advanced SQL Data Warehouse | PostgreSQL, ETL, star schema | [Code](https://github.com/KTG084/SQL-Datawarehouse) |
| Swiggy Sales Analysis | Python, PostgreSQL, Power BI | [Code](https://github.com/KTG084/Swiggy-Sales-Analysis) |
| Credit Card Transaction Analysis | Power BI, SQL, DAX | [Code](https://github.com/KTG084/Credit-Card-Report) |
| Blinkit Grocery Sales Analysis | Excel, Power Query | [Code](https://github.com/KTG084/Blinkit-Grocery-Sales-Analysis) |
| Retail Demand Analysis | Python, Scikit-learn, Power BI | |

## Terminal commands

Open the terminal from the dock and try these:

| Command | What it does |
| --- | --- |
| `help` | Lists every command |
| `about` | Says who Karan is |
| `skills` | Shows the tech stack |
| `projects` | Lists the projects |
| `open rag` | Opens a project folder |
| `resume sde` or `resume da` | Opens a resume |
| `contact` | Shows ways to get in touch |
| `wallpaper aurora` | Changes the wallpaper |
| `neofetch` | Shows system info, sort of |

There are a few hidden ones too. `sudo` might be worth a try.

## Run it locally

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
git clone https://github.com/KTG084/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Then open http://localhost:3000.

| Script | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Makes the production build |
| `npm start` | Runs the production build |
| `npm run lint` | Checks the code |

## Change the content

Nearly all the text, links, projects and skills are in [`data/portfolio.ts`](data/portfolio.ts). To add a project, add an entry to the `projects` list:

```ts
{
  slug: "my-project",
  name: "My Project",
  group: "dev", // "dev" or "data"
  stack: ["Next.js", "PostgreSQL"],
  description: ["What it does.", "How it was built."],
  links: [{ label: "GitHub", url: "https://github.com/you/my-project" }],
  image: "/images/my-project.webp", // optional
},
```

It then shows up on the desktop and in Finder, Spotlight and the terminal, and in the Gallery if it has an image. To choose where its folder sits, add its slug to `spots` in [`components/Home.tsx`](components/Home.tsx).

Images are in `public/images` and resumes are in `public/files`.

## Project structure

```
app/          Page, layout and global styles
components/   Desktop, dock, menu bar, Spotlight and wallpapers
data/         All the content
HOC/          WindowWrapper: opening, dragging, minimizing, full screen
lib/          File tree, and the code that opens files and apps
public/       Images, icons and resumes
store/        Window and system state (Zustand)
Windows/      One file per app window
```

## Built with

- [Next.js](https://nextjs.org), [React](https://react.dev) and [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) for styling
- [GSAP](https://gsap.com) for animation and dragging
- [Zustand](https://zustand.docs.pmnd.rs) for state
- [OGL](https://github.com/oframe/ogl) for the WebGL wallpapers
- [react-pdf](https://github.com/wojtekmaj/react-pdf) for the resume viewer

## Credits

The stretchy "Hello!" text is based on [a CodePen by Juan Fuentes](https://codepen.io/JuanFuentes/full/rgXKGQ).

This is a personal project inspired by macOS. It isn't affiliated with or endorsed by Apple.

## Contact

**Karanjyoti Medhi**

[GitHub](https://github.com/KTG084) · [LinkedIn](https://www.linkedin.com/in/karanjyoti-medhi-204822290/) · [LeetCode](https://leetcode.com/u/KTG084/) · [Email](mailto:karancreation1254@gmail.com)
