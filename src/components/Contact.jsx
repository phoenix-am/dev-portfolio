import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motions";
import { contactService } from "../utils/api";
import { usePortfolioData } from "../context/PortfolioContext";

const Alert = ({ dismiss, type = 'success' }) => {
  return (
    <div
      className={`fixed bottom-10 right-10 z-[100] ${type === 'success' ? 'bg-primary' : 'bg-red-500'} py-6 px-10 rounded-sm text-white font-heading font-bold shadow-modal flex items-center gap-10`}
    >
      <p className="tracking-tight">
        {type === 'success' ? '✓ Message Delivered' : '⚠️ Transmission Failed'}
      </p>
      <button
        className="opacity-50 hover:opacity-100 transition-opacity"
        onClick={() => dismiss?.()}
      >
        <span>CLOSE</span>
      </button>
    </div>
  );
};

const Contact = () => {
  const portfolioData = usePortfolioData();
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ show: false, type: 'success' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    contactService.create(form)
      .then(() => {
        setLoading(false);
        setAlert({ show: true, type: 'success' });
        setForm({
          name: "",
          email: "",
          message: "",
        });
      }).catch((err) => {
        setLoading(false);
        console.error("Contact form error:", err);
        setAlert({ show: true, type: 'error' });
      });
  };

  return (
    <div className="asymmetric-grid">
      <div className="col-span-12 lg:col-span-10">
        <motion.div
          variants={slideIn("left", "tween", 0.2, 1)}
          className="bg-surface-section p-10 sm:p-20 rounded-sm"
        >
          <p className={styles.sectionSubText}>Collaboration</p>
          <h3 className={styles.sectionHeadText}>Initiate Contact.</h3>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="mt-20 flex flex-col gap-14"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <label className="flex flex-col gap-4 group">
                <span className="text-primary font-mono text-[9px] uppercase tracking-[0.4em] font-black opacity-40 group-focus-within:opacity-100 transition-opacity">
                    01 // IDENTITY
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="bg-transparent py-4 px-0 placeholder:text-text-secondary/20 text-text-primary outline-none border-b border-primary/10 focus:border-primary transition-all font-body text-xl"
                  autoComplete="off"
                />
              </label>
              <label className="flex flex-col gap-4 group">
                <span className="text-primary font-mono text-[9px] uppercase tracking-[0.4em] font-black opacity-40 group-focus-within:opacity-100 transition-opacity">
                    02 // ELECTRONIC MAIL
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="email@example.com"
                  className="bg-transparent py-4 px-0 placeholder:text-text-secondary/20 text-text-primary outline-none border-b border-primary/10 focus:border-primary transition-all font-body text-xl"
                  autoComplete="off"
                />
              </label>
            </div>
            <label className="flex flex-col gap-4 group">
              <span className="text-primary font-mono text-[9px] uppercase tracking-[0.4em] font-black opacity-40 group-focus-within:opacity-100 transition-opacity">
                03 // BRIEFING
              </span>
              <textarea
                rows="4"
                name="message"
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Details of the proposed engagement..."
                className="bg-transparent py-4 px-0 placeholder:text-text-secondary/20 text-text-primary outline-none border-b border-primary/10 focus:border-primary transition-all font-body text-xl resize-none"
                autoComplete="off"
              />
            </label>

            <div className="flex justify-start mt-8">
              <button
                className="bg-primary text-white font-mono text-xs uppercase tracking-[0.4em] font-black py-6 px-16 rounded-sm hover:bg-primary/90 transition-all active:scale-[0.98] disabled:opacity-30"
                type="submit"
                disabled={loading}
              >
                {loading ? "INITIALIZING TRANSMISSION..." : "SEND INQUIRY"}
              </button>
            </div>
          </form>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8 p-8 bg-surface-card/50 border border-primary/10 rounded-sm">
            <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary mb-2 font-bold">DIRECT CHANNEL</p>
                <p className="text-lg font-heading font-bold text-text-primary tracking-tight">
                  {portfolioData?.socials?.email || "Reach out via the form above"}
                </p>
            </div>
            <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary mb-2 font-bold">AVAILABILITY</p>
                <p className="text-lg font-heading font-bold text-text-primary tracking-tight">
                  {portfolioData?.hero?.statusText || "Open for select engineering engagements"}
                </p>
            </div>
        </div>
      </div>
      
      {alert.show && <Alert dismiss={() => setAlert({ ...alert, show: false })} type={alert.type} />}
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
