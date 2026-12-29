import { useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { SectionWrapper } from "../hoc";
import { githubService, projectService } from "../utils/api";
import FilterButtons from "./FilterButtons";
import Icon from "./Icon";

// Below this a filter is more to read than the list itself
const FILTER_FROM = 7;

const plainText = (html) =>
  new DOMParser().parseFromString(html || "", "text/html").body.textContent.trim();

const toProjectRow = (project) => ({
  key: project._id || project.id,
  name: project.name || "Untitled project",
  description: plainText(project.description),
  group: project.category || "",
  to: `/projects/${project._id || project.id}`,
});

const toRepoRow = (repo) => ({
  key: repo.id,
  name: repo.name,
  description: repo.description || "",
  group: repo.language || "",
  href: repo.html_url,
});

const Row = ({ row }) => {
  const content = (
    <>
      <span className="lg:col-span-5 font-heading font-bold text-[32px] lg:text-[44px] leading-tight tracking-[-0.03em] break-words">
        {row.name}
      </span>
      <span className="lg:col-span-5 lg:pt-3 text-base lg:text-lg leading-snug opacity-80 line-clamp-2 self-start">
        {row.description}
      </span>
      <span className="lg:col-span-2 lg:pt-4 flex items-center lg:justify-end gap-3 text-sm font-medium">
        {row.group}
        <Icon
          name={row.href ? "out" : "arrow"}
          className="w-5 h-5 lg:opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        />
      </span>
    </>
  );
  const className =
    "group grid lg:grid-cols-12 gap-x-6 gap-y-2 py-6 lg:px-7 lg:py-7 transition-colors hover:bg-accent hover:text-accent-on";

  return (
    <li className="border-b border-line">
      {row.to ? (
        <Link to={row.to} className={className}>{content}</Link>
      ) : (
        <a href={row.href} target="_blank" rel="noopener noreferrer" className={className}>{content}</a>
      )}
    </li>
  );
};

Row.propTypes = { row: PropTypes.object.isRequired };

const RowList = ({ rows, filterLabel }) => {
  const [selected, setSelected] = useState("All");
  const groups = useMemo(() => ["All", ...new Set(rows.map((r) => r.group).filter(Boolean))], [rows]);
  const visible = selected === "All" ? rows : rows.filter((r) => r.group === selected);

  return (
    <>
      {rows.length >= FILTER_FROM && groups.length > 2 && (
        <div className="mb-6">
          <FilterButtons label={filterLabel} options={groups} selected={selected} onSelect={setSelected} />
        </div>
      )}
      <ul className="border-t border-line">
        {visible.map((row) => <Row key={row.key} row={row} />)}
      </ul>
    </>
  );
};

RowList.propTypes = {
  rows: PropTypes.array.isRequired,
  filterLabel: PropTypes.string.isRequired,
};

const LoadingRows = () => (
  <div aria-hidden="true" className="skeleton border-t border-line">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="grid lg:grid-cols-12 gap-x-6 gap-y-3 border-b border-line py-6 lg:px-7 lg:py-9">
        <div className="skeleton-bone rounded h-8 w-56 lg:col-span-5" />
        <div className="skeleton-bone rounded h-5 w-4/5 lg:col-span-5 lg:mt-2" />
        <div className="skeleton-bone rounded h-4 w-20 lg:col-span-2 lg:mt-2 lg:justify-self-end" />
      </div>
    ))}
  </div>
);

const Works = () => {
  const [projects, setProjects] = useState([]);
  const [github, setGithub] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = projectService
      .getAll({ limit: 100 })
      .then((res) => {
        const data = res.data?.data || res.data;
        const list = data?.projects || (Array.isArray(data) ? data : []);
        setProjects(list.filter((p) => p.status !== "Archived").map(toProjectRow));
      })
      .catch((err) => console.error("Error fetching projects:", err));

    const loadRepos = githubService
      .getShowcase()
      .then((res) => {
        const data = res.data?.data;
        if (data?.configured && data.showSection && data.profile) {
          setGithub({ url: data.profile.html_url, rows: (data.repos || []).slice(0, 9).map(toRepoRow) });
        }
      })
      .catch((err) => console.error("Failed to fetch GitHub showcase:", err));

    Promise.all([loadProjects, loadRepos]).then(() => setLoading(false));
  }, []);

  const repos = github?.rows || [];

  return (
    <div aria-busy={loading}>
      <h2 className="text-4xl leading-tight mb-8">Selected work</h2>

      {loading && <LoadingRows />}
      {!loading && projects.length > 0 && <RowList rows={projects} filterLabel="Filter projects by category" />}
      {!loading && repos.length > 0 && (
        <>
          {projects.length > 0 && <h3 className="text-2xl mt-14 mb-6">On GitHub</h3>}
          <RowList rows={repos} filterLabel="Filter repositories by language" />
        </>
      )}
      {!loading && projects.length === 0 && repos.length === 0 && (
        <p className="border-t border-line pt-6 text-lg text-text-secondary">Projects will appear here soon.</p>
      )}

      {github?.url && !loading && (
        <a href={github.url} target="_blank" rel="noopener noreferrer" className="link mt-6">
          All repositories on GitHub <Icon name="arrow" className="w-4 h-4" />
        </a>
      )}
    </div>
  );
};

export default SectionWrapper(Works, "work");
