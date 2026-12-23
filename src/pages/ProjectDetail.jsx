import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { projectService } from "../utils/api";
import { useGoToSection } from "../utils/useGoToSection";
import Icon from "../components/Icon";

const ProjectDetail = () => {
  const { id } = useParams();
  const goToSection = useGoToSection();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    projectService
      .getById(id)
      .then((res) => setProject(res.data?.data || null))
      .catch((err) => console.error("Error fetching project details:", err))
      .finally(() => setLoading(false));
  }, [id]);

  const backLink = (
    <button type="button" onClick={() => goToSection("work")} className="link">
      <Icon name="back" className="w-4 h-4" /> Back to all work
    </button>
  );

  if (loading) {
    return (
      <div className="wrap min-h-screen pt-36" aria-busy="true">
        <p role="status" className="sr-only">Loading project</p>
        <div aria-hidden="true" className="skeleton space-y-6">
          <div className="skeleton-bone rounded h-14 w-3/5" />
          <div className="skeleton-bone rounded h-5 w-64" />
          <div className="skeleton-bone rounded-lg aspect-video w-full" />
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="wrap min-h-[70vh] pt-36">
        <h1 className="text-5xl leading-tight">This project isn&apos;t here.</h1>
        <p className="mt-4 mb-4 text-lg text-text-secondary">It may have moved or been unpublished.</p>
        {backLink}
      </div>
    );
  }

  const tags = project.resolved_tags?.length ? project.resolved_tags : project.tags || [];
  const facts = [
    ["Category", project.category],
    ["Status", project.status],
    ["Built with", tags.map((tag) => tag.name || tag).join(", ")],
  ].filter(([, value]) => value);

  return (
    <div className="wrap min-h-screen pt-28 lg:pt-32 pb-20 lg:pb-28">
      <Helmet>
        <title>{`${project.name} | Anmol Mehta`}</title>
        <meta
          name="description"
          content={project.description?.replace(/<[^>]*>?/gm, "").slice(0, 155) || project.name}
        />
      </Helmet>

      {backLink}
      <h1 className="mt-4 text-5xl lg:text-[80px] leading-none tracking-[-0.04em] break-words">{project.name}</h1>

      {(project.live_link || project.github_link) && (
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          {project.live_link && (
            <a href={project.live_link} target="_blank" rel="noopener noreferrer" className="btn">Open the live site</a>
          )}
          {project.github_link && (
            <a href={project.github_link} target="_blank" rel="noopener noreferrer" className="link">
              View the source code <Icon name="out" className="w-4 h-4" />
            </a>
          )}
        </div>
      )}

      {project.image_path && (
        <img
          src={project.image_path}
          alt=""
          className="mt-12 w-full aspect-video object-cover rounded-lg border border-line bg-surface-card"
        />
      )}

      <div className="mt-14 grid lg:grid-cols-[240px_minmax(0,680px)] gap-x-16 gap-y-10">
        <dl className="border-t border-line self-start">
          {facts.map(([label, value]) => (
            <div key={label} className="border-b border-line py-4">
              <dt className="text-sm text-text-secondary">{label}</dt>
              <dd className="mt-1">{value}</dd>
            </div>
          ))}
        </dl>
        <div>
          {project.description && (
            <div className="prose article max-w-none" dangerouslySetInnerHTML={{ __html: project.description }} />
          )}
          {project.case_study && (
            <>
              <h2 className="mt-14 mb-6 text-3xl">How it was built</h2>
              <div className="prose article max-w-none" dangerouslySetInnerHTML={{ __html: project.case_study }} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
