"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type Sheet = {
  id: string;
  src: string;
  alt: string;
};

type ArchiveProject = {
  id: string;
  code: string;
  name: string;
  year: string;
  type: string;
  summary: string;
  hero: { src: string; alt: string };
  sheets: Sheet[];
};

const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: "p01",
    code: "ARC-2024-06",
    name: "堆叠游城",
    year: "2024",
    type: "游客中心",
    summary:
      "以“堆叠”为核心空间策略，将游客中心与文化书屋复合组织，通过体块穿插、灰空间连接与垂直游览动线，重构熙南里历史街区中的公共文化体验。",
    hero: {
      src: "/projects/projects-1/1.jpg",
      alt: "展板一",
    },
    sheets: [
      {
        id: "s1",
        src: "/projects/projects-1/2.jpg",
        alt: "展板二",
      },
      {
        id: "s2",
        src: "/projects/projects-1/3.jpg",
        alt: "展板三",
      },
      {
        id: "s3",
        src: "/projects/projects-1/4.jpg",
        alt: "展板四",
      },
      {
        id: "s4",
        src: "/projects/projects-1/5.jpg",
        alt: "展板五",
      },
      {
        id: "s5",
        src: "/projects/projects-1/6.jpg",
        alt: "展板六",
      },
      {
        id: "s6",
        src: "/projects/projects-1/7.jpg",
        alt: "展板七",
      },
    ],
  },
  {
    id: "p02",
    code: "ARC-2023-12",
    name: "城中巷落",
    year: "2023",
    type: "社区养老中心",
    summary:
      "项目以“巷落”作为空间原型，将社区养老中心嵌入老城肌理之中，通过连续巷道、开放庭院与共享灰空间，重建老年人与社区之间的日常联系。",
    hero: {
      src: "/projects/projects-2/展板1.jpg",
      alt: "展板一",
    },
    sheets: [
      {
        id: "s1",
        src: "/projects/projects-2/展板2.jpg",
        alt: "展板二",
      },
      {
        id: "s2",
        src: "/projects/projects-2/展板3.jpg",
        alt: "展板三",
      },
      {
        id: "s3",
        src: "/projects/projects-2/展板4.jpg",
        alt: "展板四",
      },
      {
        id: "s4",
        src: "/projects/projects-2/展板5.jpg",
        alt: "展板五",
      },
      {
        id: "s5",
        src: "/projects/projects-2/展板6.jpg",
        alt: "展板六",
      },
      {
        id: "s6",
        src: "/projects/projects-2/展板7.jpg",
        alt: "展板七",
      },
    ],
  },
  {
    id: "p04",
    code: "ARC-2026-05",
    name: "盒筑之城",
    year: "2026",
    type: "商业办公街区",
    summary:
      "以长江流经南京的水流形态为灵感，通过体块切割与错动塑造富有流动感的街区空间，结合开放式步行系统与公共节点，打造兼具城市活力与交流体验的商业办公综合体。",
    hero: {
      src: "/projects/projects-4/5.9.png",
      alt: "5.9",
    },
    sheets: [
      {
        id: "s1",
        src: "/projects/projects-4/5.11.png",
        alt: "5.11",
      },
    ],
  },
  {
    id: "p03",
    code: "ARC-2025-12",
    name: "有邻无界",
    year: "2025",
    type: "现代住宅·共享社区 ",
    summary:
      "以“有邻·无界”为理念，打造面向城市青年与务工人群的共享型公租社区，通过垂直绿化、公共社交与复合功能空间，营造开放、多元、共生的居住生态。",
    hero: {
      src: "/projects/projects-3/1.jpg",
      alt: "展板一",
    },
    sheets: [
      {
        id: "s1",
        src: "/projects/projects-3/2.jpg",
        alt: "展板二",
      },
      {
        id: "s2",
        src: "/projects/projects-3/3.jpg",
        alt: "展板三",
      },
      {
        id: "s3",
        src: "/projects/projects-3/4.jpg",
        alt: "展板四",
      },
      {
        id: "s4",
        src: "/projects/projects-3/5.jpg",
        alt: "展板五",
      },
      {
        id: "s5",
        src: "/projects/projects-3/6.jpg",
        alt: "展板六",
      },
      {
        id: "s6",
        src: "/projects/projects-3/7.jpg",
        alt: "展板七",
      },
      {
        id: "s7",
        src: "/projects/projects-3/8.jpg",
        alt: "展板八",
      },
    ],
  },
];

const SKILLS = [
  "D5 Render",
  "V-RAY",
  "AutoCAD",
  "SketchUp",
  "Enscape",
  "Photoshop",
  "InDesign",
  "Illustrator",
];

export default function Home() {
  const [activeId, setActiveId] = useState<string>(ARCHIVE_PROJECTS[0]!.id);
  const [scrollY, setScrollY] = useState(0);

  const active = useMemo(
    () => ARCHIVE_PROJECTS.find((p) => p.id === activeId) ?? ARCHIVE_PROJECTS[0]!,
    [activeId],
  );

  const onScroll = useCallback(() => {
    setScrollY(typeof window !== "undefined" ? window.scrollY : 0);
  }, []);

  useEffect(() => {
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  const parallaxSlow = scrollY * 0.035;
  const parallaxMid = scrollY * 0.055;
  const parallaxFast = scrollY * 0.02;

  return (
    <div
      className="relative min-h-screen overflow-x-hidden bg-[#f5f3ee] text-[#1d1d1d]"
      style={{
        fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {/* 纸张肌理：极轻噪点 + 柔光，避免“互联网高光 UI” */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.22] mix-blend-multiply"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, rgba(29,29,29,0.03) 0px, rgba(29,29,29,0.03) 1px, transparent 1px, transparent 3px),
            repeating-linear-gradient(90deg, rgba(29,29,29,0.02) 0px, rgba(29,29,29,0.02) 1px, transparent 1px, transparent 4px)
          `,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-white/25 via-transparent to-[#e7e2d8]/35"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1920px] flex-col md:flex-row">
        {/* 左侧导览：约 25% */}
        <aside
          className="md:border-r md:border-[#1d1d1d]/10 md:w-[25%] md:min-w-[240px] md:max-w-[320px]"
          style={{ transform: `translateY(${parallaxSlow * -1}px)` }}
        >
          <div className="sticky top-0 flex h-auto min-h-screen flex-col gap-10 px-6 py-10 md:px-8 md:py-12">
            <header className="space-y-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#7c8f99]">
                Archive Index
              </p>
              <div className="space-y-2">
                <h1 className="text-2xl font-light tracking-[0.02em] md:text-3xl">
                  Joey Ye/叶楚宇
                </h1>
                <p className="text-sm leading-relaxed text-[#7c8f99]">建筑学</p>
              </div>
            </header>

            <section className="space-y-3 border-t border-[#1d1d1d]/10 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#7c8f99]">
                Note
              </p>
              <p className="text-[13px] leading-[1.85] text-[#1d1d1d]/85">
              关注商业空间与城市公共界面的设计，注重空间叙事与街区体验。熟悉 AI 生图逻辑与数字化表达，能够结合 GPT-Image、Nano-banana等工具进行方案推敲与视觉呈现，探索建筑设计与数字技术的融合表达。
              </p>
            </section>

            <section className="space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#7c8f99]">
                Tooling
              </p>
              <ul className="flex flex-wrap gap-2">
                {SKILLS.map((tag) => (
                  <li key={tag}>
                    <span className="inline-flex rounded-sm border border-[#1d1d1d]/12 bg-[#e7e2d8]/60 px-2.5 py-1 text-[11px] tracking-wide text-[#1d1d1d]/80 transition-colors duration-500 ease-out hover:border-[#1d1d1d]/22 hover:bg-[#e7e2d8]">
                      {tag}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-auto space-y-4 border-t border-[#1d1d1d]/10 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#7c8f99]">
                Contact
              </p>
              <div className="space-y-2 text-[12px] leading-relaxed text-[#1d1d1d]/75">
                <p>
                  <span className="text-[#7c8f99]">Email</span>
                  <br />
                  <a
                    className="border-b border-[#1d1d1d]/20 transition-colors duration-500 hover:border-[#1d1d1d]/50"
                    href="mailto:2041178123@qq.com"
                  >
                    2041178123@qq.com
                  </a>
                </p>
                <p>
                  <span className="text-[#7c8f99]">WeChat</span>
                  <br />
                  <span className="tracking-wide">aksi1932</span>
                </p>
                <p className="pt-1 font-mono text-[10px] text-[#7c8f99]/80">
                  Nanjing · CN
                </p>
              </div>
            </section>
          </div>
        </aside>

        {/* 右侧档案系统：约 75% */}
        <main className="flex-1 border-t border-[#1d1d1d]/10 md:border-t-0">
          <div className="px-5 py-10 md:px-12 md:py-14 lg:px-16">
            <div
              className="mb-10 flex flex-col gap-3 md:mb-14"
              style={{ transform: `translateY(${parallaxFast}px)` }}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#7c8f99]">
                Drawing Set / Selected Works
              </p>
              <h2 className="max-w-xl text-xl font-light tracking-wide md:text-2xl">
                项目档案
              </h2>
              <p className="max-w-2xl text-[13px] leading-relaxed text-[#1d1d1d]/65">
                
              </p>
            </div>

            {/* 文件夹列表 */}
            <nav
              aria-label="项目档案索引"
              className="mb-12 space-y-1 border-y border-[#1d1d1d]/10 py-1"
            >
              {ARCHIVE_PROJECTS.map((p, index) => {
                const selected = p.id === active.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveId(p.id)}
                    className={[
                      "group relative flex w-full items-baseline gap-4 rounded-sm px-3 py-3 text-left transition-all duration-500 ease-out md:px-4",
                      selected
                        ? "bg-[#e7e2d8] text-[#1d1d1d]"
                        : "text-[#1d1d1d]/55 hover:bg-[#e7e2d8]/50 hover:text-[#1d1d1d]",
                    ].join(" ")}
                  >
                    <span className="font-mono text-[10px] text-[#7c8f99] transition-colors duration-500 group-hover:text-[#1d1d1d]/45">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">
                      <span className="block text-[13px] tracking-wide transition-transform duration-500 ease-out group-hover:translate-x-0.5">
                        {p.name}
                      </span>
                      <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#7c8f99]">
                        {p.code} · {p.year}
                      </span>
                    </span>
                    <span className="hidden font-mono text-[10px] text-[#7c8f99] sm:block">
                      {p.type}
                    </span>
                    {selected ? (
                      <span
                        aria-hidden
                        className="absolute left-0 top-1/2 h-8 w-px -translate-y-1/2 bg-[#1d1d1d]/35"
                      />
                    ) : null}
                  </button>
                );
              })}
            </nav>

            {/* 展板展开 */}
            <article
              className="space-y-12 md:space-y-16"
              style={{ transform: `translateY(${parallaxMid * -0.25}px)` }}
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="space-y-5 lg:col-span-5">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#7c8f99]">
                      {active.code}
                    </p>
                    <span className="text-[11px] text-[#1d1d1d]/45">
                      {active.year}
                    </span>
                  </div>
                  <h3 className="text-2xl font-light tracking-[0.02em] md:text-[28px]">
                    {active.name}
                  </h3>
                  <p className="text-[12px] uppercase tracking-[0.18em] text-[#7c8f99]">
                    {active.type}
                  </p>
                  <p className="pt-2 text-[13px] leading-[1.9] text-[#1d1d1d]/78">
                    {active.summary}
                  </p>
                </div>

                <figure className="lg:col-span-7">
                  <div className="overflow-hidden rounded-sm border border-[#1d1d1d]/8 bg-[#e7e2d8] shadow-[0_1px_0_rgba(29,29,29,0.04)] transition-shadow duration-700 ease-out hover:shadow-[0_18px_40px_-28px_rgba(29,29,29,0.18)]">
                    <div className="group relative aspect-[16/10] w-full overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={active.hero.src}
                        alt={active.hero.alt}
                        className="absolute inset-0 block h-full w-full object-cover object-center transition-transform duration-[900ms] ease-out group-hover:scale-[1.02]"
                        loading="lazy"
                        decoding="async"
                      />
                      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#f5f3ee]/90 via-transparent to-transparent px-4 py-3">
                        <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-[#7c8f99]">
                          Sheet 00 — Cover
                        </span>
                      </figcaption>
                    </div>
                  </div>
                </figure>
              </div>

              {active.sheets.length > 0 ? (
                <section className="space-y-6">
                  <div className="flex items-end justify-between gap-4 border-b border-[#1d1d1d]/10 pb-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#7c8f99]">
                        
                      </p>
                      <p className="mt-1 text-sm font-light tracking-wide text-[#1d1d1d]/80">
                        
                      </p>
                    </div>
                    <p className="hidden text-right font-mono text-[10px] text-[#7c8f99] sm:block">
                     
                      <br />
                     
                    </p>
                  </div>

                  <ol className="flex list-none flex-col gap-4 md:gap-5 lg:gap-6">
                    {active.sheets.map((sheet, i) => (
                      <li key={`${active.id}:${sheet.id}`} className="w-full">
                        <figure className="group relative w-full overflow-hidden rounded-sm border border-[#1d1d1d]/8 bg-[#e7e2d8]">
                          <div className="relative aspect-[16/10] w-full overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={sheet.src}
                              alt={sheet.alt}
                              className="absolute inset-0 block h-full w-full object-cover object-center transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
                              loading="lazy"
                              decoding="async"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#f5f3ee]/25 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                            <figcaption className="pointer-events-none absolute left-0 top-0 z-10 max-w-[85%] p-3 md:p-4">
                              <span className="block font-mono text-[9px] uppercase tracking-[0.26em] text-[#7c8f99]">
                                Plate {String(i + 1).padStart(2, "0")}
                              </span>
                              <span className="mt-1 block text-[11px] leading-snug text-[#1d1d1d]/70">
                                {sheet.alt}
                              </span>
                            </figcaption>
                          </div>
                        </figure>
                      </li>
                    ))}
                  </ol>
                </section>
              ) : null}

              <footer className="border-t border-[#1d1d1d]/10 pt-8 text-center font-mono text-[9px] uppercase tracking-[0.32em] text-[#7c8f99]/80">
                Joey Ye · Architectural Archive · {new Date().getFullYear()}
              </footer>
            </article>
          </div>
        </main>
      </div>
    </div>
  );
}
