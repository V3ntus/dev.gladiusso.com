import FuzzyText from "@/lib/components/FuzzyText";
import Link from "next/link";
import React from "react";
import {Archive, File, Globe, Home, Terminal} from "lucide-react";

type NavItem = {
  href: string;
  label: string;
  icon: React.JSX.Element
}

export default function TopNavBar() {
  const navItems: NavItem[] = [
    {
      href: "/",
      label: "HOME",
      icon: <Home className="p-2 nav" size="48px"/>
    },
    {
      href: "https://v3ntus.github.io/",
      label: "ARCHIVE",
      icon: <Archive className="p-2 nav" size="48px"/>
    },
    {
      href: "/cv",
      label: "RÉSUMÉ",
      icon: <File className="p-2 nav" size="48px" />
    },
    {
      href: "https://github.com/V3ntus",
      label: "GITHUB",
      icon: <Globe className="p-2 nav" size="48px"/>
    }
  ];

  return <div
    className="animate-in slide-in-from-top top-0 w-full fixed h-16 bg-background border-b border-[var(--surface-container-high)] grid grid-cols-3 items-center justify-between select-none z-10"
  >
    <div className="hidden md:block">
      <FuzzyText fontSize="24px" fontFamily="Space Grotesk" baseIntensity={0.09}>
        [DEV_V3NTUS]
      </FuzzyText>
    </div>
    <div className="block md:hidden px-4 text-2xl font-display font-bold">
      [D]
    </div>
    <div>
      <nav className="flex flex-row lg:gap-2 items-center justify-around md:justify-center">
        {navItems.map((item: NavItem) => <span key={item.href}>
          <Link href={item.href} key={`${item.href}-d`} className="font-display nav p-2 lg:px-6 hidden md:inline">
            {item.label}
          </Link>
          <Link href={item.href} key={`${item.href}-m`} className="font-display inline md:hidden">
            {item.icon}
          </Link>
        </span>)}
      </nav>
    </div>
    <div className="ml-auto mr-4">
      <Terminal/>
    </div>
  </div>
}