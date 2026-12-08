"use client";

import Image from "next/image";
import { ArrowDownRight, Code2, Layers3, Sparkles } from "lucide-react";
import { MouseEvent, useState } from "react";

export function HeroSection() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 10,
      y: ((event.clientY - bounds.top) / bounds.height - 0.5) * -10,
    });
  }

  return (
    <section className="relative isolate overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-x-0 top-0 h-full opacity-80" />
      <div className="pulse-glow pointer-events-none absolute right-[9%] top-[15%] h-64 w-64 rounded-full bg-primary/20 blur-[100px]" />

      <div className="relative mx-auto grid min-h-[calc(100svh-73px)] max-w-7xl items-center gap-12 px-6 py-16 sm:py-20 lg:grid-cols-[1.04fr_.96fr] lg:gap-16 lg:py-12">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-2 font-mono text-xs font-semibold tracking-wide text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <p className="section-kicker mb-5">Mobile application developer</p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[.98] tracking-[-.055em] text-white sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
            Building apps that feel
            <span className="text-gradient block">effortlessly useful.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            I&apos;m Luqman Hakim — a Flutter developer who turns complex workflows into dependable Android and iOS experiences.
          </p>

          <span><strong className="mr-2 text-xl font-semibold text-white">1+</strong> year building mobile , iOS and Android </span>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="shine-button inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(110,231,223,.22)]">
              Explore my work <ArrowDownRight size={18} aria-hidden="true" />
            </a>
            <a href="#contact" className="inline-flex items-center justify-center rounded-xl border border-border bg-card/50 px-5 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:border-primary/40 hover:bg-accent">
              Let&apos;s build something
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[505px] py-6 lg:py-0">
          <div className="float-slow pointer-events-none absolute -right-2 top-0 z-20 hidden items-center gap-2 rounded-xl border border-primary/20 bg-[#10243a]/90 px-3 py-2.5 text-xs font-medium text-primary shadow-2xl backdrop-blur sm:flex">
            <Code2 size={15} /> Clean architecture
          </div>
          <div className="float-delayed pointer-events-none absolute -bottom-3 -left-2 z-20 hidden items-center gap-2 rounded-xl border border-[#d9ff74]/20 bg-[#10243a]/90 px-3 py-2.5 text-xs font-medium text-[#d9ff74] shadow-2xl backdrop-blur sm:flex">
            <Sparkles size={15} /> Detail-driven UI
          </div>

          <div
            onMouseMove={handleMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            className="group relative aspect-[.86] rounded-[2rem] border border-white/10 bg-[#0a192a] p-2 shadow-[0_32px_90px_rgba(0,0,0,.38)]"
            style={{ perspective: "1000px" }}
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-primary/30 via-transparent to-[#d9ff74]/20 opacity-80" />
            <div className="absolute inset-8 rounded-full border border-primary/20" />
            <div className="hero-orbit absolute inset-16 rounded-full border border-dashed border-primary/20" />
            <div
              className="relative flex h-full items-end justify-center overflow-hidden rounded-[1.6rem] bg-[radial-gradient(circle_at_50%_30%,#1c4661_0%,#0c1a2a_53%,#07111f_100%)] transition-transform duration-300 ease-out"
              style={{ transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` }}
            >
              <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-primary/10 to-transparent" />
              <div className="hero-sheen pointer-events-none absolute -inset-y-12 -left-1/2 z-20 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-primary/12 to-transparent" />
              <div className="hero-portrait relative z-10 flex h-[96%] items-end">
                <Image
                  src="/images/luqman-portfolio.png"
                  alt="Luqman Hakim"
                  width={850}
                  height={1050}
                  priority
                  className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_28px_25px_rgba(0,0,0,.45)] transition-transform duration-500 group-hover:scale-[1.035]"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#07111f] to-transparent" />
            </div>
          </div>

          <div className="absolute bottom-10 left-8 z-20 flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b1d30]/85 px-3.5 py-3 backdrop-blur-md">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary"><Layers3 size={18} /></span>
            <span className="text-xs text-muted-foreground">Currently crafting<br /><strong className="text-sm font-semibold text-white">Flutter experiences</strong></span>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden border-y border-border bg-[#091726]/85 py-4">
        <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap font-mono text-xs font-semibold tracking-[.16em] text-muted-foreground">
          {["FLUTTER", "DART", "BLOC", "REST API", "FIREBASE", "APP STORE", "GOOGLE PLAY", "FLUTTER", "DART", "BLOC", "REST API", "FIREBASE", "APP STORE", "GOOGLE PLAY"].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-10"><span className="h-1.5 w-1.5 rounded-full bg-primary" />{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
