"use client"

import TypingText from "@/lib/components/TypingText";
import {SectionHeader} from "@/lib/components/Section";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardSubTitle,
  CardTitle
} from "@/lib/components/Card";

import {
  SiDjango,
  SiFlutter,
  SiGithub,
  SiNextdotjs,
  SiProxmox,
  SiPython,
  SiRust,
  SiTypescript
} from '@icons-pack/react-simple-icons';
import Link from "next/link";

export default function Home() {
  return (
    <div className="p-2 md:p-16 flex flex-col max-w-dvw select-none gap-8">
      <div className="flex flex-col gap-16 min-h-[650px] h-[83dvh] mt-16">
        <div className="flex flex-col">
          <TypingText text="[ LOC 0:0 // INITIAL_LOAD ]" className="font-display text-zinc-600 tracking-widest py-8"/>
          <TypingText text="V3NTUS" className="text-8xl md:text-9xl font-display wrap-anywhere text-foreground"
                      showCursor={false}/>
          <TypingText text="SOFTWARE_ENGINEER"
                      className="text-2xl sm:text-6xl lg:text-7xl font-display wrap-anywhere text-zinc-400"/>
        </div>

        <span className="max-w-76 text-zinc-400">
        A focus on structural integrity, deterministic performance, and characteristic appearance.
        Architecture design through code-level precision and core minimalism.
      </span>

        <div className="flex flex-row gap-4">
          <Link
            href="#projects"
            className="border w-min py-4 px-8 bg-white text-black transition hover:bg-zinc-200 hover:scale-[101%]"
          >
            INIT_PROJECTS
          </Link>
          <Link
            href="https://v3ntus.github.io/"
            className="border w-min py-4 px-8 bg-background transition hover:bg-zinc-900 hover:scale-[101%]"
          >
            VIEW_SCHEMA
          </Link>
        </div>
      </div>

      <SectionHeader firstText="[ 01_COMPETENCIES ]" secondText="AUGMENTATIONS" id="projects"/>

      <div className="md:grid grid-cols-5 grid-rows-3 gap-4 mb-32">
        <Card className="col-span-3">
          <CardHeader>
            <CardSubTitle>
              [ NODE_01 ]
            </CardSubTitle>
            <CardTitle>REMBO</CardTitle>
            <CardDescription>
              Embedded general purpose radio application for Raspberry Pi and HackRF
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <CardAction>
              <Link
                href="https://github.com/V3ntus/rembo"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiGithub/>
              </Link>
            </CardAction>
            <div className="flex flex-row w-full justify-end gap-2 text-zinc-600">
              <SiFlutter/>
            </div>
          </CardFooter>
        </Card>

        <Card className="col-span-2 col-start-4">
          <CardHeader>
            <CardSubTitle>
              [ NODE_02 ]
            </CardSubTitle>
            <CardTitle>WATCHER</CardTitle>
            <CardDescription>
              WiFi/BLE snooper web service based on captured Kismet data
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <CardAction>
              <Link
                href="https://github.com/V3ntus/watcher"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiGithub/>
              </Link>
            </CardAction>
            <div className="flex flex-row w-full justify-end gap-2 text-zinc-600">
              <SiRust/>
              <SiNextdotjs/>
              <SiTypescript/>
            </div>
          </CardFooter>
        </Card>

        <Card className="col-span-3 col-start-2 row-start-2 bg-surface-container-low">
          <CardHeader>
            <CardSubTitle>
              [ NODE_03 ]
            </CardSubTitle>
            <CardTitle>ASSET_MANAGER</CardTitle>
            <CardDescription>
              Hardware asset service, developed in-house for <b>Lockheed Martin</b>
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <div className="flex flex-row w-full justify-end gap-2 text-zinc-600">
              <SiPython/>
              <SiDjango/>
              <SiNextdotjs/>
              <SiTypescript/>
            </div>
          </CardFooter>
        </Card>

        <Card className="col-span-3 col-start-3 row-start-3 bg-surface-container-high">
          <CardHeader>
            <CardSubTitle>
              [ NODE_04 ]
            </CardSubTitle>
            <CardTitle>APOLLO</CardTitle>
            <CardDescription>
              DOCSIS High Split and GPON/EPON fiber planning and QC suite, developed in-house for <b>Charter
              Communications</b>
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <div className="flex flex-row w-full justify-end gap-2 text-zinc-600">
              <SiFlutter/>
            </div>
          </CardFooter>
        </Card>

        <Card className="col-span-2 col-start-1 row-start-3 bg-surface-container-lowest">
          <CardHeader>
            <CardSubTitle>
              [ NODE_05 ]
            </CardSubTitle>
            <CardTitle>NIBBLECHANGE</CardTitle>
            <CardDescription>
              A Lunch Money budget software front-end written in Flutter
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <CardAction>
              <Link
                href="https://github.com/V3ntus/nibblechange"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiGithub/>
              </Link>
            </CardAction>
            <div className="flex flex-row w-full justify-end gap-2 text-zinc-600">
              <SiFlutter/>
            </div>
          </CardFooter>
        </Card>
      </div>

      <SectionHeader firstText="[ 02_EXHIBITS ]" secondText="CORE_ARCHITECTURE"/>

      <div className="md:grid grid-cols-2 grid-rows-2 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">HOMELAB</h1>
          <span className="font-display font-light text-sm tracking-widest text-zinc-400">
            $&gt; OS: NIXOS<br/>
            $&gt; HYPERVISOR: PROXMOX
          </span>
          <p className="p-4 text-zinc-400 font-display">Reproducible. Immutable.</p>
          <p className="p-4 text-zinc-400 font-display">
            A collection of backbone services and augmentations for
            internal use, utilizing an "IaaC"-like environment for declarative configuration with fully-functional
            secrets management, network configuration, hardened security, and increased service transparency.
          </p>
        </div>
        <Link href="https://github.com/V3ntus/nixos" className="row-span-2 bg-surface-container-low">
          <Card className="h-full">
            <CardHeader>
              <CardSubTitle>
                [ NODE_01]
              </CardSubTitle>
              <CardTitle>V3NTUS/NIXOS</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col justify-center items-center h-full">
              <SiProxmox color="var(--color-zinc-800)" size="128px"/>
            </CardContent>
          </Card>
        </Link>
      </div>

      <div className="bg-surface-container-high h-96 flex flex-col justify-center items-center">
        <h1 className="font-display text-sm tracking-widest text-zinc-400 py-8">[ CONTACT_PROTOCOL ]</h1>

        <p className="font-display text-2xl tracking_wider">BUILDING_FOR_PRECISION ?</p>

        <p className="font-display text-2xl tracking_wider">LET'S_COLLABORATE</p>

        <Link href="mailto:joe@gladiusso.com"
              className="py-4 underline underline-offset-4 font-display tracking-widest text-zinc-200">INITIATE_HANDSHAKE</Link>
      </div>
    </div>
  );
}
