import { SectionWrapper } from "../hoc";
import { technologies as defaultTechnologies } from "../constants";
import { usePortfolioData } from "../context/PortfolioContext";

const Tech = () => {
  const saved = usePortfolioData()?.technologies;
  const technologies = saved?.length > 0 ? saved : defaultTechnologies;

  return (
    <div className="grid lg:grid-cols-12 gap-x-8 gap-y-6">
      <h2 className="lg:col-span-5 text-4xl leading-tight">Tools I work with</h2>
      <ul className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-6 border-t border-line">
        {technologies.map((tech, index) => (
          <li key={tech.name + index} className="border-b border-line py-3.5">{tech.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default SectionWrapper(Tech, "");
