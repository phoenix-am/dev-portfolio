import { SectionWrapper } from "../hoc";
import { usePortfolioData } from "../context/PortfolioContext";

const Experience = () => {
  const experiences = usePortfolioData()?.experiences ?? [];

  return (
    <>
      <h2 className="text-4xl leading-tight mb-8">Experience</h2>
      <ol className="border-t border-line">
        {experiences.map((experience, index) => (
          <li key={index} className="grid lg:grid-cols-12 gap-x-8 gap-y-3 border-b border-line py-8">
            <p className="lg:col-span-2 lg:pt-1.5 text-text-secondary">{experience.date}</p>
            <div className="lg:col-span-4">
              <h3 className="text-2xl leading-snug">{experience.title}</h3>
              <p className="mt-1 text-text-secondary">{experience.company_name}</p>
            </div>
            <ul className="lg:col-span-6 list-disc pl-5 space-y-2 leading-relaxed text-text-secondary marker:text-primary">
              {(experience.points ?? []).map((point, i) => <li key={i}>{point}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </>
  );
};

export default SectionWrapper(Experience, "experience");
