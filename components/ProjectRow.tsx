import Link from "next/link";
import type { Project } from "@/content/projects";
import { ArrowUpRight } from "./icons";

export default function ProjectRow({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <li>
      <Link className="row" href={`/travaux/${project.slug}`}>
        <span className="num">{String(index + 1).padStart(2, "0")}</span>
        <span className="title">{project.title}</span>
        <span className="desc">{project.summary}</span>
        <span className="meta">
          {project.year} · {project.role}
        </span>
        <span className="go" aria-hidden="true">
          <ArrowUpRight />
        </span>
      </Link>
    </li>
  );
}
