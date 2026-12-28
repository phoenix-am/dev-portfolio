import { useEffect } from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const EMAIL = "hello@anmolmehta.dev";
const UPDATED = "29 December 2026";
const LINK = "text-primary underline underline-offset-4";

const Mail = () => <a href={`mailto:${EMAIL}`} className={LINK}>{EMAIL}</a>;

const Page = ({ title, description, intro, updated, children }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="wrap min-h-screen pt-28 pb-20 lg:pt-36 lg:pb-28">
      <Helmet>
        <title>{`${title} | Anmol Mehta`}</title>
        <meta name="description" content={description} />
      </Helmet>
      <header className="mb-10 lg:mb-14">
        <h1 className="text-5xl lg:text-[80px] leading-none tracking-[-0.04em]">{title}</h1>
        <p className="mt-5 max-w-xl text-lg lg:text-xl leading-relaxed text-text-secondary">{intro}</p>
        {updated && <p className="mt-4 text-[15px] text-text-secondary">Last updated {UPDATED}</p>}
      </header>
      {children}
    </div>
  );
};

Page.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  intro: PropTypes.string.isRequired,
  updated: PropTypes.bool,
  children: PropTypes.node,
};

const Text = ({ children }) => <div className="prose article max-w-[42rem]">{children}</div>;

Text.propTypes = { children: PropTypes.node };

const DETAILS = [
  { term: "Business name", detail: "Anmol Mehta" },
  { term: "Type", detail: "Sole proprietorship, registered in India as a micro enterprise" },
  { term: "Services", detail: "Custom software development and web design" },
  { term: "Location", detail: "Ahmedabad, Gujarat, India" },
  { term: "Email", detail: <Mail /> },
];

export const ContactPage = () => (
  <Page
    title="Contact"
    description="Business details and contact information for Anmol Mehta, software development and web design in Ahmedabad, India."
    intro="Who runs this site, and how to reach the business behind it."
  >
    <dl className="max-w-3xl border-t border-line">
      {DETAILS.map(({ term, detail }) => (
        <div key={term} className="grid sm:grid-cols-3 gap-x-8 gap-y-1 border-b border-line py-5">
          <dt className="text-text-secondary">{term}</dt>
          <dd className="sm:col-span-2 text-lg">{detail}</dd>
        </div>
      ))}
    </dl>
    <p className="mt-8 max-w-xl text-lg leading-relaxed text-text-secondary">
      For a new project, email a few lines about what you need. For questions about your data, see
      the <Link to="/privacy" className={LINK}>privacy policy</Link>.
    </p>
  </Page>
);

export const PrivacyPage = () => (
  <Page
    title="Privacy policy"
    description="What data anmolmehta.dev collects, why, who handles it and how to have it deleted."
    intro="What this site collects, why, and how to have it deleted."
    updated
  >
    <Text>
      <p>
        This policy covers anmolmehta.dev and admin.anmolmehta.dev. Both are run by Anmol Mehta, a sole
        proprietorship in Ahmedabad, Gujarat, India. In this policy, &ldquo;I&rdquo; means that business.
      </p>

      <h2>What is collected</h2>
      <h3>When you send a message</h3>
      <p>Your name, email address and message. I use them to read and answer it.</p>
      <h3>When you read or like an article</h3>
      <p>
        Your IP address is stored with the article, so that repeat visits aren&apos;t counted as new readers and a
        like can be taken back. I don&apos;t use it to identify you.
      </p>
      <h3>When you comment on an article</h3>
      <p>Your name, email address and comment. Your name and comment appear under the article for everyone to read.</p>
      <h3>When you have an account on the admin panel</h3>
      <ul>
        <li>Your name and email address, and any profile details you add.</li>
        <li>If you use Google to sign in, the name, email address and account ID that Google shares.</li>
        <li>Your recent sign-ins: the time, the method, and the browser and device type.</li>
        <li>The articles, projects and images you save.</li>
      </ul>
      <h3>In your browser</h3>
      <p>
        The site remembers whether you chose the light or dark theme. The admin panel also keeps you signed in. I
        don&apos;t use advertising or analytics trackers.
      </p>

      <h2>Who else handles it</h2>
      <p>I never sell your data. These companies process it so that the site can work:</p>
      <ul>
        <li><strong>Cloudflare</strong> delivers the site and forwards email.</li>
        <li><strong>Render</strong> runs the server.</li>
        <li><strong>Supabase</strong> stores the database.</li>
        <li>
          <strong>Google</strong> provides fonts, sign-in and the email inbox. Its Gemini service handles text when an
          account holder uses the AI writing tools.
        </li>
        <li>
          <strong>Tavily</strong> receives sentences from an article when an account holder checks its originality.
        </li>
      </ul>
      <p>
        They may process data outside India, and like most hosts they keep their own technical logs. I may also have
        to disclose data where the law requires it.
      </p>

      <h2>How long it is kept</h2>
      <p>
        I keep messages, accounts and article records until they are no longer needed, or until you ask me to delete
        them.
      </p>

      <h2 id="delete">See, correct or delete your data</h2>
      <p>
        Email <Mail /> from the address you used, and say what you would like to see, correct or delete. I will answer
        within 30 days. To have an IP address removed, include it in your message.
      </p>
      <p>You can write to the same address with a complaint about how your data was handled.</p>

      <h2>Security</h2>
      <p>
        Connections to the site are encrypted, and passwords are stored only in hashed form. No system is perfectly
        secure, so please don&apos;t send passwords or payment details through the contact form.
      </p>

      <h2>Children</h2>
      <p>This site isn&apos;t meant for children under 18, and I don&apos;t knowingly collect their data.</p>

      <h2>Changes</h2>
      <p>If this policy changes, the new version appears here with a new date.</p>
    </Text>
  </Page>
);

export const TermsPage = () => (
  <Page
    title="Terms"
    description="The terms for using anmolmehta.dev and its admin panel."
    intro="The rules for using this site and its admin panel."
    updated
  >
    <Text>
      <p>
        These terms apply to anmolmehta.dev and admin.anmolmehta.dev, run by Anmol Mehta, a sole proprietorship in
        Ahmedabad, Gujarat, India. By using the site, you accept them.
      </p>

      <h2>Using the site</h2>
      <p>
        You may read, link to and share the pages here. Please don&apos;t try to break into the site, overload it, or
        use it to send spam or anything unlawful.
      </p>

      <h2>Content</h2>
      <p>
        The articles, projects and design belong to Anmol Mehta or to the authors named on them. You may quote short
        passages with a link back. Ask first before republishing more than that.
      </p>

      <h2>Accounts</h2>
      <p>
        If you have an account on the admin panel, keep your sign-in details to yourself. What you write stays yours,
        and you allow it to be stored, and shown on the site once it is published. An account that breaks these terms
        may be closed.
      </p>

      <h2>Client work</h2>
      <p>
        Nothing on this site is an offer or a quote. Paid work is covered by its own written agreement, which says
        what will be delivered, when and at what price.
      </p>

      <h2>No guarantees</h2>
      <p>
        The site and its articles are provided as they are. Articles are general information, so check that they fit
        your case before relying on them. As far as the law allows, Anmol Mehta isn&apos;t liable for losses that come
        from using the site.
      </p>

      <h2>Law</h2>
      <p>These terms follow the laws of India, and disputes go to the courts of Ahmedabad, Gujarat.</p>

      <h2>Questions</h2>
      <p>
        Write to <Mail />. If these terms change, the new version appears here with a new date.
      </p>
    </Text>
  </Page>
);
