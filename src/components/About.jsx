import { services as defaultServices } from "../constants";
import { SectionWrapper } from "../hoc";
import { usePortfolioData } from "../context/PortfolioContext";

const About = () => {
  const data = usePortfolioData();
  const services = data?.services?.length > 0 ? data.services : defaultServices;

  return (
    <div className="grid lg:grid-cols-12 gap-x-8 gap-y-12">
      <div className="lg:col-span-5 lg:pr-8">
        <p className="text-sm text-text-secondary">What I do</p>
        <h2 className="mt-3 text-4xl lg:text-5xl leading-[1.02]">
          {data?.about?.ethos || "One person from database to interface."}
        </h2>
        {data?.about?.intro && (
          <p className="mt-6 max-w-md leading-relaxed text-text-secondary">{data.about.intro}</p>
        )}
      </div>

      <dl className="lg:col-span-7 border-t border-line">
        {services.map((service, index) => (
          <div
            key={service.title + index}
            className="grid sm:grid-cols-[1fr_1.35fr] gap-x-6 gap-y-2 border-b border-line py-6"
          >
            <dt className="font-heading font-bold text-xl leading-snug tracking-tight">{service.title}</dt>
            <dd className="leading-relaxed text-text-secondary">{service.description}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default SectionWrapper(About, "about");
