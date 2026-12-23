import { SectionWrapper } from "../hoc";
import { usePortfolioData } from "../context/PortfolioContext";

const Feedbacks = () => {
  const testimonials = usePortfolioData()?.testimonials ?? [];

  return (
    <>
      <h2 className="text-4xl leading-tight mb-8">What people say</h2>
      <ul className="border-t border-line">
        {testimonials.map(({ testimonial, name, designation, company, image }, index) => (
          <li key={index} className="grid lg:grid-cols-12 gap-x-8 gap-y-6 border-b border-line py-10">
            <blockquote className="lg:col-span-8 font-heading font-bold text-2xl lg:text-3xl leading-snug tracking-tight">
              {testimonial}
            </blockquote>
            <div className="lg:col-span-4 flex items-start gap-4">
              {image && <img src={image} alt="" className="w-12 h-12 rounded-lg object-cover" />}
              <div>
                <p className="font-medium">{name}</p>
                <p className="text-text-secondary">{[designation, company].filter(Boolean).join(", ")}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};

export default SectionWrapper(Feedbacks, "");
