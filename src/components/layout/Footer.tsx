import React from "react";
import Image from "next/image";
import Link from "next/link";
import {Code2, Briefcase, ArrowUpRight, ArrowUp, Mail} from "lucide-react";

const quickLinks = [
  {name: "Home", href: "#home"},
  {name: "About", href: "#about"},
  {name: "Skills", href: "#skills"},
  {name: "Projects", href: "#projects"},
  {name: "Experience", href: "#experience"},
  {name: "Contact", href: "#contact"},
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/SonuKumarPaswan",
    icon: Code2,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sonukumarpaswan/",
    icon: Briefcase,
  },
];

const Footer = () => {
  // const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-line bg-background">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-accent/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-accent-secondary/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              href="#home"
              aria-label="Sonu Paswan Home"
              className="inline-flex"
            >
              <Image
                src="/logo.png"
                alt="Sonu Paswan - Full Stack Developer"
                width={180}
                height={100}
                className="h-14 w-auto object-contain"
              />
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-muted">
              I'm Sonu Paswan, a Full Stack Developer passionate about building
              modern, scalable, and user-friendly web applications. I turn ideas
              into digital experiences through clean code and creative
              problem-solving.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-muted transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
                  >
                    <Icon size={19} />
                  </Link>
                );
              })}

              <Link
                href="https://leetcode.com/u/zsonukumar0578/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-xs font-bold text-muted transition-all duration-300 hover:-translate-y-1 hover:border-accent-secondary hover:text-accent-secondary"
              >
                LC
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-base font-semibold text-foreground">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center text-sm text-muted transition-colors duration-300 hover:translate-x-1 hover:text-accent-hover"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-base font-semibold text-foreground">
              Let's Connect
            </h3>

            <p className="mb-6 text-sm leading-7 text-muted">
              Have a project idea or an opportunity? Let's connect and build
              something meaningful together.
            </p>

            <a
              href="mailto:sonupaswan.dev@gmail.com"
              className="group inline-flex items-center gap-2 break-all text-sm font-medium text-accent-secondary transition-colors hover:text-accent-hover"
            >
              <Mail size={17} className="shrink-0" />
              sonupaswan.dev@gmail.com
              <ArrowUpRight
                size={15}
                className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            <Link
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-secondary px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/20"
            >
              Start a Project
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-line py-7 sm:flex-row">
          <p className="text-center text-xs text-subtle sm:text-left">
            {/* © {currentYear}{" "} */}
            <span className="font-medium text-foreground">Sonu Paswan</span>.
            All rights reserved.
          </p>

          <p className="text-xs text-subtle">
            Designed & Built with{" "}
            <span className="font-medium text-accent">Passion</span> and Code.
          </p>

          <Link
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-muted transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
          >
            <ArrowUp size={19} />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
