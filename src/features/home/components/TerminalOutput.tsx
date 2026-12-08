import { profile } from "@/content/profile";
import { siteConfig } from "@/config/site";
import { TextLink } from "@/components/ui/TextLink";
import { getGroupedTechnologies } from "@/lib/content/technologies";

import { terminalCommands } from "../data/terminalCommands";
import type { TerminalCommand } from "../types/terminal";

interface TerminalOutputProps {
  command: TerminalCommand;
}

export function TerminalOutput({ command }: TerminalOutputProps) {
  switch (command) {
    case "whoami":
      return <WhoamiOutput />;

    case "skills":
      return <SkillsOutput />;

    case "projects":
      return <ProjectsOutput />;

    case "education":
      return <EducationOutput />;

    case "contact":
      return <ContactOutput />;

    case "help":
      return <HelpOutput />;

    case "clear":
      return null;
  }
}

function WhoamiOutput() {
  return (
    <div className="space-y-3">
      <p className="font-semibold text-primary-light">{profile.name}</p>

      <p className="text-foreground">{profile.title}</p>

      <p className="text-muted">{profile.introduction}</p>

      <p className="text-muted">Based in {profile.location}</p>
    </div>
  );
}

function SkillsOutput() {
  const groups = getGroupedTechnologies();

  return (
    <div className="space-y-4">
      {groups.map((group) => (
        <div key={group.id} className="space-y-1">
          <p className="text-primary-light">{group.label}</p>

          <p className="text-muted">
            {group.technologies.map((technology) => technology.name).join(", ")}
          </p>
        </div>
      ))}
    </div>
  );
}

function ProjectsOutput() {
  return (
    <div className="space-y-3">
      <p className="text-primary-light">Selected projects:</p>

      <ul className="space-y-3">
        <li>
          <TextLink href="/projects/yokoris">Yökoris</TextLink>
          <p className="text-muted">Workforce management platform</p>
        </li>

        <li>
          <TextLink href="/projects/cleanplanner-ai">CleanPlanner AI</TextLink>
          <p className="text-muted">Intelligent shift planning assistant</p>
        </li>

        <li>
          <TextLink href="/projects/saveit">SaveIt</TextLink>
          <p className="text-muted">OCR-powered receipt management</p>
        </li>
      </ul>

      <TextLink href="/projects">View all projects</TextLink>
    </div>
  );
}

function EducationOutput() {
  const { education } = profile;

  return (
    <div className="space-y-2">
      <p className="text-primary-light">{education.institution}</p>

      <p className="text-foreground">{education.degree}</p>

      <p className="text-muted">{education.specialization}</p>

      <p className="text-muted">{education.startYear} – Present</p>

      <p className="text-primary">{education.status}</p>
    </div>
  );
}

function ContactOutput() {
  const { email, githubUrl, linkedinUrl } = siteConfig.contact;

  return (
    <div className="space-y-3">
      <p className="text-primary-light">Contact information:</p>

      {email && (
        <p className="break-all">
          <span className="text-muted">Email: </span>

          <TextLink href={`mailto:${email}`}>{email}</TextLink>
        </p>
      )}

      {githubUrl && (
        <p>
          <span className="text-muted">GitHub: </span>

          <TextLink href={githubUrl} target="_blank">
            Developer profile
          </TextLink>
        </p>
      )}

      {linkedinUrl && (
        <p>
          <span className="text-muted">LinkedIn: </span>

          <TextLink href={linkedinUrl} target="_blank">
            Professional profile
          </TextLink>
        </p>
      )}

      <TextLink href="/contact">Contact page</TextLink>
    </div>
  );
}

function HelpOutput() {
  return (
    <div className="space-y-3">
      <p className="text-primary-light">Available commands:</p>

      <dl className="space-y-2">
        {terminalCommands.map((command) => (
          <div key={command.id} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-2">
            <dt className="text-primary">{command.id}</dt>

            <dd className="text-muted">{command.description}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
