import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { projectService } from "../utils/api";

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const loadProject = async () => {
      try {
        const res = await projectService.getById(id);
        setProject(res.data?.data || null);
      } catch (err) {
        console.error("Error fetching project details:", err);
      } finally {
        setLoading(false);
      }
    };
    loadProject();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-surface-base pt-24">
        <div className="w-12 h-12 rounded-full border-2 border-primary/10 border-t-primary animate-spin" />
        <p className="text-text-secondary text-xs font-mono uppercase tracking-[0.3em]">
          Loading Case Study...
        </p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-surface-base pt-24 px-6 text-center">
        <h1 className="text-4xl font-heading font-bold text-text-primary">Case Study Not Found</h1>
        <p className="text-text-secondary max-w-md">
          The requested deployment could not be located or may have been archived.
        </p>
        <Link
          to="/#work"
          className="bg-primary text-white font-body font-bold py-3 px-8 rounded-sm hover:bg-primary-container transition-colors"
        >
          Back to Selected Deployments
        </Link>
      </div>
    );
  }

  const tags = project.resolved_tags?.length ? project.resolved_tags : project.tags || [];

  return (
    <article className="min-h-screen bg-surface-base pt-32 pb-24 px-6 sm:px-16">
      <Helmet>
        <title>{project.name} | Case Study</title>
        <meta
          name="description"
          content={project.description?.replace(/<[^>]*>?/gm, "").slice(0, 155) || project.name}
        />
      </Helmet>

      <div className="max-w-5xl mx-auto">
        <div className="mb-10 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-text-secondary">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <a href="/#work" className="hover:text-primary transition-colors">Projects</a>
          <span>/</span>
          <span className="text-primary font-bold">{project.category || "Case Study"}</span>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-6">
          {project.status && (
            <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest">
              {project.status}
            </span>
          )}
          {tags.map((tag, i) => (
            <span
              key={tag._id || tag.id || i}
              className="bg-surface-card text-text-secondary px-4 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest"
            >
              {tag.name || tag}
            </span>
          ))}
        </div>

        <h1 className="text-4xl sm:text-6xl font-heading font-bold text-text-primary leading-tight mb-8">
          {project.name}
        </h1>

        <div className="flex flex-wrap gap-4 mb-12">
          {project.live_link && (
            <a
              href={project.live_link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white font-body font-bold py-3.5 px-8 rounded-sm hover:bg-primary-container transition-colors"
            >
              Launch Live Demo ↗
            </a>
          )}
          {project.github_link && (
            <a
              href={project.github_link}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-primary/20 text-primary font-body font-bold py-3.5 px-8 rounded-sm hover:bg-surface-card transition-colors"
            >
              View Source Code
            </a>
          )}
        </div>

        {project.image_path && (
          <div className="w-full aspect-[16/9] rounded-sm overflow-hidden bg-surface-card mb-16 shadow-modal">
            <img
              src={project.image_path}
              alt={project.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="bg-surface-section p-8 sm:p-12 rounded-sm mb-12">
          <p className="text-primary font-mono text-xs uppercase tracking-[0.3em] mb-4">
            01 // Overview
          </p>
          <div
            className="prose prose-lg dark:prose-invert max-w-none text-text-secondary"
            dangerouslySetInnerHTML={{
              __html: project.description || "<p>No overview provided.</p>",
            }}
          />
        </div>

        {project.case_study && (
          <div className="bg-surface-card p-8 sm:p-12 rounded-sm">
            <p className="text-primary font-mono text-xs uppercase tracking-[0.3em] mb-4">
              02 // Technical Case Study
            </p>
            <div
              className="prose prose-lg dark:prose-invert max-w-none text-text-primary"
              dangerouslySetInnerHTML={{ __html: project.case_study }}
            />
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectDetail;
