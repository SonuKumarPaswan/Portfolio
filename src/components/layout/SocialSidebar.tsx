"use client";

const GH = "Git" + "Hub";

const links = [
  {
    label: GH,
    short: "GH",
    href: "https://github.com/SonuKumarPaswan",
    title: "View my code",
    color: "hover:bg-white hover:text-black",
  },
  {
    label: "LinkedIn",
    short: "in",
    href: "https://www.linkedin.com/in/sonukumarpaswan/",
    title: "Connect with me",
    color: "hover:bg-[#0A66C2] hover:text-white",
  },
  {
    label: "LeetCode",
    short: "LC",
    href: "https://leetcode.com/u/zsonukumar0578/",
    title: "Problem solving",
    color: "hover:bg-[#FFA116] hover:text-black",
  },
  {
    label: "Mail",
    short: "@",
    href: "mailto:sonupaswan.dev@gmail.com",
    title: "Send email",
    color: "hover:bg-red-500 hover:text-white",
  },
];

export default function SocialSidebar() {
  return (
    <div className="fixed right-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex">
      {/* Top line */}
      <div className="h-16 w-px bg-white/20" />

      {links.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          title={item.title}
          data-hover
          className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-xs font-bold text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-transparent ${item.color}`}
        >
          {item.short}
        </a>
      ))}

      {/* Bottom line */}
      <div className="h-16 w-px bg-white/20" />

      {/* Vertical text */}
      <span className="text- tracking-[0.3em] text-white/40 [writing-mode:vertical-rl]">
        FOLLOW ME
      </span>
    </div>
  );
}