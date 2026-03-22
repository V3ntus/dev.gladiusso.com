import Link from "next/link";

type WorkExperience = {
  title: string,
  employer: string,
  startDate: Date,
  endDate?: Date | null,
  location: string,
  jobDuties: string[],
}

export default function CVPage() {
  const workExperiences: WorkExperience[] = [
    {
      title: "Senior IT Engineer",
      employer: "Lockheed Martin",
      startDate: new Date(2025, 9),
      endDate: null,
      location: "Denver, CO",
      jobDuties: [
        "Interfaced with end-users within Lockheed Martin to provide positive desktop hardware and software support.",
        "Developed a full-stack asset management application written in Python and Next.js to solve tedious inventory management tasks.",
        "Demonstrated time management skills, coordinating deployment schedules with clients, abiding by security principles and clearance limitations.",
        "Participated in a leadership position for Lockheed Martin's \"Back to Office\" initiative, contributing to a fast paced deployment of 1,000+ machines exceeding timeline expectations positively.",
        "Demonstrated problem solving skills innovating unique solutions to troubleshoot IT issues related to networking, hardware degradation, and system administration.",
      ]
    },
    {
      title: "Full-Stack Software Engineer",
      employer: "TechServ Consulting and Engineering",
      startDate: new Date(2024, 0),
      endDate: new Date(2025, 6),
      location: "Remote - Tyler, TX",
      jobDuties: [
        "Architected and developed telecommunication management software using Python FastAPI backend and React.JS frontend, delivering end-to-end solutions for enterprise clients.",
        "Drove core strategic initiatives including product roadmap development and operational optimization.",
        "Spearheaded a comprehensive full-stack refactor that reduced new client onboarding time by 80%, directly impacting revenue generation and customer satisfaction.",
        "Enhanced development infrastructure by optimizing Git workflows and CI/CD pipelines in AWS, while leading the implementation of GraphQL, Grafana, Django, and unit testing frameworks to improve code quality and deployment efficiency.",
        "Engineered a real-time API integration with ArcGIS that empowered field technicians with instant access to critical geospatial data, streamlining field operations.",
      ]
    },
    {
      title: "Telecommunications Engineer, II & Product Owner",
      employer: "TechServ Consulting and Engineering",
      startDate: new Date(2023, 3),
      endDate: new Date(2024, 0),
      location: "Tyler, TX",
      jobDuties: [
        "Designed and engineered PON fiber optic and coax network infrastructure using advanced GIS suite technologies, ensuring optimal network topology and coverage.",
        "Created custom GIS QA/QC and automation software that increased designer accuracy and operational efficiency by 75%, reducing daily project completion time from 80 to 20 man-hours per job.",
        "Collaborated directly with executive leadership and directors to assess team capacity, prioritize critical projects, and align technical deliverables with strategic business objectives.",
      ]
    }
  ];

  return <div className="flex flex-col mt-32 px-8 gap-4 md:max-w-[80dvw]">
    <h1 className="text-6xl">
      JOSEPH PACKARD
    </h1>

    <span className="text-sm font-display text-zinc-400">joe@gladiusso.com - Denver, CO</span>

    <span>
      Professional software engineer with extensive experience building full-stack services,
      system administration, and IT architecture engineering
    </span>

    <hr/>

    <h2 className="font-display text-zinc-400 text-lg">PROFESSIONAL_EXPERIENCE</h2>

    {workExperiences.map((job, idx) => <section key={`job-${idx}`} className="grid grid-cols-2 px-2 py-4" style={{
      gridTemplateRows: 'auto auto 1fr'
    }}>
      <div className="font-bold uppercase text-display">{job.title}</div>
      <div
        className="text-right">{job.startDate.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })} - {job.endDate?.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      }) ?? "Present"}</div>
      <div className="italic">{job.employer}</div>
      <div className="text-right">{job.location}</div>
      <div className="col-span-2 pt-4 px-8">
        <ul className="list-disc">
          {job.jobDuties.map((duties, idx) => <li key={idx}>{duties}</li>)}
        </ul>
      </div>
    </section>)}

    <hr />

    <h2 className="font-display text-zinc-400 text-lg">EDUCATION</h2>

    <section className="grid grid-cols-2 px-2 py-4" style={{
      gridTemplateRows: 'auto auto 1fr'
    }}>
      <div className="font-bold uppercase text-display">AS, Network Technology</div>
      <div
        className="text-right">December 2023</div>
      <div className="italic">Tyler Junior College</div>
      <div className="text-right">Tyler, TX</div>
      <div className="col-span-2 pt-4 px-8">
        <ul className="list-disc">
          <li>Magna Cum Laude, Phi Theta Kappa Honors Society</li>
        </ul>
      </div>
    </section>

    <hr />

    <h2 className="font-display text-zinc-400 text-lg">CERTIFICATIONS</h2>

    <ul className="list-disc px-8">
      <li>CompTIA Network+</li>
      <li>ISC<sup>2</sup> Certified in Cybersecurity</li>
    </ul>

    <hr />

    <section className="p-4 mb-16">
      <Link href="https://www.linkedin.com/in/gladiusso" className="underline-offset-4 underline text-xl">LinkedIn</Link>
    </section>
  </div>
}