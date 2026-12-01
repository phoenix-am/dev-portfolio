import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motions";
import { projectService } from "../utils/api";

const ProjectCard = ({ index, project }) => {
  const navigate = useNavigate();
  const isLarge = index % 3 === 0;
  const projectId = project._id || project.id;
  const formattedDate = project.createdAt
    ? new Date(project.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })
    : "Featured";

  return (
    <motion.div
      variants={fadeIn("up", "spring", Math.min(index * 0.12, 0.5), 0.7)}
      className={`${isLarge ? "lg:col-span-8" : "lg:col-span-4"} col-span-12 group`}
    >
      <div
        onClick={() => projectId && navigate(`/projects/${projectId}`)}
        className="bg-surface-card border border-primary/5 rounded-md overflow-hidden transition-all duration-300 hover:bg-surface-floating hover:-translate-y-1 hover:shadow-modal cursor-pointer flex flex-col h-full"
      >
        <div className="relative w-full aspect-[16/9] overflow-hidden bg-surface-section">
          <img
            src={project.image_path || "https://placehold.co/800x450?text=Project+Preview"}
            alt={project.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

          <div
            className="absolute top-5 right-5 flex gap-2.5"
            onClick={(e) => e.stopPropagation()}
          >
            {project.live_link && (
              <button
                type="button"
                onClick={() => window.open(project.live_link, "_blank", "noopener,noreferrer")}
                title="Live Demo"
                className="bg-slate-950/70 backdrop-blur-md text-white px-3.5 py-2 rounded-full hover:bg-primary text-[11px] font-mono font-bold uppercase tracking-wider transition-colors"
              >
                Live ↗
              </button>
            )}
            {project.github_link && (
              <button
                type="button"
                onClick={() => window.open(project.github_link, "_blank", "noopener,noreferrer")}
                title="Source Code"
                className="bg-slate-950/70 backdrop-blur-md p-2.5 rounded-full hover:bg-primary transition-colors"
              >
                <img src={github} alt="github" className="w-4 h-4 object-contain invert" />
              </button>
            )}
          </div>

          {project.category && (
            <span className="absolute bottom-4 left-5 text-[10px] font-mono uppercase tracking-[0.2em] text-white/90 bg-slate-950/60 backdrop-blur-md px-3 py-1 rounded-full">
              {project.category}
            </span>
          )}
        </div>

        <div className="p-8 sm:p-10 flex flex-col flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-5">
            {project.status && (
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest leading-none">
                {project.status}
              </span>
            )}
            {project.is_featured && (
              <span className="bg-amber-500/15 text-amber-600 dark:text-amber-300 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest leading-none">
                Featured
              </span>
            )}
          </div>

          <h3 className="text-2xl sm:text-4xl font-heading font-bold text-text-primary mb-3 leading-tight group-hover:text-primary transition-colors">
            {project.name || "Untitled Project"}
          </h3>

          <p className="text-text-secondary text-base sm:text-lg leading-relaxed font-body mb-8 line-clamp-2">
            {project.description?.replace(/<[^>]*>?/gm, "") ||
              "Experimental architecture focused on performance and scale."}
          </p>

          <div className="mt-auto pt-6 border-t border-primary/10 flex items-center justify-between">
            <span className="text-xs font-mono text-text-secondary/70 uppercase tracking-[0.2em]">
              {formattedDate}
            </span>
            <span className="text-primary text-xs font-heading font-bold uppercase tracking-[0.15em] flex items-center gap-2">
              Case Study <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Works = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await projectService.getAll({ limit: 100 });
        const rawData = res.data?.data || res.data;
        const projectArray = (rawData?.projects || (Array.isArray(rawData) ? rawData : []))
          .filter((p) => p.status !== "Archived");
        setProjects(projectArray);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
    return ["All", ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[360px] gap-6">
        <div className="w-12 h-12 rounded-full border-2 border-primary/10 border-t-primary animate-spin" />
        <p className="text-text-secondary text-xs font-mono uppercase tracking-[0.3em]">Querying Archive...</p>
      </div>
    );
  }

  return (
    <div className="asymmetric-grid">
      <div className="col-span-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <motion.div variants={textVariant()}>
              <p className={styles.sectionSubText}>Portfolio</p>
              <h2 className={styles.sectionHeadText}>Selected Deployments.</h2>
            </motion.div>

            <motion.p
              variants={fadeIn("", "", 0.1, 1)}
              className="mt-6 text-text-secondary text-lg sm:text-xl max-w-2xl leading-relaxed font-body"
            >
              A curated collection of production architectures, developer tools, and high-fidelity digital interfaces.
            </motion.p>
          </div>

          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-widest transition-all ${
                    selectedCategory === cat
                      ? "bg-primary text-white font-bold shadow-sm"
                      : "bg-surface-card text-text-secondary hover:text-primary hover:bg-surface-floating"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-16 grid grid-cols-12 gap-8 lg:gap-10">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project._id || project.id || index} index={index} project={project} />
          ))}

          {filteredProjects.length === 0 && (
            <div className="col-span-12 p-12 sm:p-16 bg-surface-card border border-primary/10 rounded-md text-center">
              <p className="text-primary font-mono text-xs uppercase tracking-[0.3em] mb-3">
                00 // Deployment Archive
              </p>
              <h3 className="text-2xl font-heading font-bold text-text-primary mb-2">
                No Projects Published Yet
              </h3>
              <p className="text-text-secondary max-w-md mx-auto">
                Add your first project from the Admin CMS to showcase architecture summaries, live demos, and technical case studies here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Works, "work");
