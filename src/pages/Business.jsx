import { useEffect } from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const EMAIL = "hello@anmolmehta.dev";
const LINK = "text-primary underline underline-offset-4";

const Mail = () => <a href={`mailto:${EMAIL}`} className={LINK}>{EMAIL}</a>;

const Page = ({ title, description, intro, updated, children }) => {
  useEffect(() => {
    // A link such as /privacy#whatsapp leads to that part
    const part = document.getElementById(window.location.hash.slice(1));
    if (part) part.scrollIntoView();
    else window.scrollTo(0, 0);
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
        {updated && <p className="mt-4 text-[15px] text-text-secondary">Last updated {updated}</p>}
      </header>
      {children}
    </div>
  );
};

Page.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  intro: PropTypes.string.isRequired,
  updated: PropTypes.string,
  children: PropTypes.node,
};

const Text = ({ children }) => <div className="prose article max-w-[42rem] [&_h2]:scroll-mt-28">{children}</div>;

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
    description="What data anmolmehta.dev and Portfolio Builder collect, why, who handles it and how to have it deleted."
    intro="What this site and Portfolio Builder collect, why, and how to have it deleted."
    updated="30 December 2026"
  >
    <Text>
      <p>
        This policy covers anmolmehta.dev, admin.anmolmehta.dev and Portfolio Builder, which is the dashboard at
        app.anmolmehta.dev and the sites at sites.anmolmehta.dev. All are run by Anmol Mehta, a sole proprietorship
        in Ahmedabad, Gujarat, India. In this policy, &ldquo;I&rdquo; means that business.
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
      <h3>When you have an account on Portfolio Builder</h3>
      <ul>
        <li>The name, email address and account ID that Google shares when you sign in.</li>
        <li>Your recent sign-ins: the time, the method, and the browser and device type.</li>
        <li>Your site, with the texts, projects, articles and images you save.</li>
      </ul>
      <h3>When you visit a site made with Portfolio Builder</h3>
      <p>
        Messages, comments, views and likes are stored as described above, for the owner of that site. The owner sees
        what you send and decides how to use it.
      </p>
      <p>
        I also count how many visits each site gets per day. So that the same visitor isn&apos;t counted again and
        again, a scrambled code made from the IP address is kept for about a day. The daily count itself says nothing
        about who visited.
      </p>
      <h3>In your browser</h3>
      <p>
        The site remembers whether you chose the light or dark theme. The admin panel and the Portfolio Builder
        dashboard also keep you signed in. I don&apos;t use advertising or analytics trackers.
      </p>

      <h2 id="whatsapp">WhatsApp</h2>
      <p>
        A Portfolio Builder customer can connect their own WhatsApp Business number, and then read and answer its
        messages in the dashboard.
      </p>
      <h3>When you connect a number</h3>
      <p>
        I store the number, its display name, the IDs of the WhatsApp account and an access key from Meta. The key is
        encrypted. I use it only to receive and send your messages and manage your message templates. I never see your
        Facebook password, and I don&apos;t store your WhatsApp PIN.
      </p>
      <h3>When you write to a connected number</h3>
      <p>
        I store your phone number or WhatsApp ID, your WhatsApp profile name, and the text, time and delivery status of
        the messages in the chat. Photos, voice notes and files are not stored, only their captions and that one was sent.
      </p>
      <p>
        The business you wrote to decides how your messages are used. I store them on its behalf so that it can answer
        you. I don&apos;t use WhatsApp messages for advertising or to train AI, and I don&apos;t share them with
        anyone except the companies below that make the service work.
      </p>

      <h2>Who else handles it</h2>
      <p>I never sell your data. These companies process it so that the site can work:</p>
      <ul>
        <li><strong>Cloudflare</strong> delivers the site and forwards email.</li>
        <li><strong>Render</strong> runs the server of this site and the admin panel.</li>
        <li>
          <strong>Amazon Web Services</strong> runs the server of Portfolio Builder, in Mumbai, India.
        </li>
        <li>
          <strong>Supabase</strong> stores the databases. The one of Portfolio Builder is in Mumbai, India.
        </li>
        <li><strong>Meta</strong> runs WhatsApp and carries its messages.</li>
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
        I keep messages from the contact form, accounts and article records until they are no longer needed, or until
        you ask me to delete them.
      </p>
      <p>WhatsApp is different:</p>
      <ul>
        <li>Each message is deleted 90 days after it was sent.</li>
        <li>
          The name and number in a chat stay until the business disconnects its number or someone asks me to delete
          them.
        </li>
        <li>
          When a business disconnects its number or its account is deleted, the access key, chats and messages are
          deleted at once.
        </li>
      </ul>

      <h2 id="delete">See, correct or delete your data</h2>
      <p>
        Email <Mail /> from the address you used, and say what you would like to see, correct or delete. I will answer
        within 30 days. To have an IP address removed, include it in your message.
      </p>
      <p>
        For WhatsApp messages, send me your phone number and the name of the business you wrote to. You can also ask that
        business directly. To delete a connected number yourself, open WhatsApp in the Portfolio Builder dashboard and
        choose Disconnect. This doesn&apos;t delete the messages on anyone&apos;s phone.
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
    description="The terms for using anmolmehta.dev, its admin panel and Portfolio Builder, including WhatsApp."
    intro="The rules for using this site and Portfolio Builder."
    updated="30 December 2026"
  >
    <Text>
      <p>
        These terms apply to anmolmehta.dev, admin.anmolmehta.dev and Portfolio Builder, which is the dashboard at
        app.anmolmehta.dev and the sites at sites.anmolmehta.dev. All are run by Anmol Mehta, a sole proprietorship in
        Ahmedabad, Gujarat, India. In these terms, &ldquo;I&rdquo; means that business. By using any of them, you
        accept these terms.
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
        If you have an account on the admin panel or Portfolio Builder, keep your sign-in details to yourself. What you write stays yours,
        and you allow it to be stored, and shown on the site once it is published. An account that breaks these terms
        may be closed.
      </p>

      <h2 id="portfolio-builder">Portfolio Builder</h2>
      <p>
        Portfolio Builder lets you make your own site and answer WhatsApp messages from it. You have to be at least 18
        to have an account. If you use it for a business, you confirm that you may act for that business.
      </p>
      <h3>Your site</h3>
      <ul>
        <li>What you publish is your responsibility. Only use texts, pictures and names that you have the right to use.</li>
        <li>
          Don&apos;t pretend to be someone else, and don&apos;t publish anything unlawful, hateful, sexual, misleading
          or harmful.
        </li>
        <li>
          Visitors may send you messages and comments. Use their details only to answer them, and follow the privacy
          laws that apply to you.
        </li>
        <li>The AI writing tools make mistakes. Check what they write before you publish it.</li>
      </ul>
      <h3>Price and limits</h3>
      <p>
        Portfolio Builder is free at the moment. If that changes, I will tell you first, and you pay nothing unless you
        agree to it. There are limits, such as how many projects, articles and images you can save and how often you can
        use the AI tools. They can change.
      </p>

      <h2 id="whatsapp">WhatsApp</h2>
      <p>If you connect a WhatsApp number to Portfolio Builder, these rules apply too:</p>
      <ul>
        <li>Only connect a number that belongs to you or your business.</li>
        <li>
          Follow Meta&apos;s rules, including the{" "}
          <a href="https://business.whatsapp.com/policy" className={LINK} target="_blank" rel="noopener noreferrer">
            WhatsApp Business Messaging Policy
          </a>
          . They also say what may not be sold or offered on WhatsApp.
        </li>
        <li>
          Only write first to people who agreed to get messages from your business. Stop when someone asks you to. No
          spam and no bought lists of numbers.
        </li>
        <li>
          Tell people how you use their messages. You decide that, and I store the messages on your behalf, as the{" "}
          <Link to="/privacy#whatsapp" className={LINK}>privacy policy</Link> describes.
        </li>
        <li>
          Meta sets the prices for messages and bills your own payment method. Those costs are between you and Meta.
        </li>
        <li>Messages are deleted from Portfolio Builder 90 days after they were sent, so keep your own copy of what you need.</li>
        <li>Don&apos;t rely on it for emergencies or anything else where a late message could harm someone.</li>
      </ul>
      <p>
        WhatsApp belongs to Meta. Portfolio Builder is not run or endorsed by Meta, and Meta can limit or block a
        number, change its rules or stop its service. I have no control over that.
      </p>

      <h2 id="ending">Suspending and ending an account</h2>
      <p>
        If you break these terms, or people complain about your messages, I may turn off WhatsApp for your site, suspend
        the site or close the account. For the first two, the dashboard shows you the reason. If you think I got it
        wrong, write to me. You can still ask me to delete everything.
      </p>
      <p>
        You can stop at any time. To get a copy of your data or have your site or account deleted, email <Mail />{" "}
        from the address you sign in with. After an account is deleted, a scrambled code with that month&apos;s usage
        counts stays for 90 days, so that the limits can&apos;t be reset by coming back.
      </p>
      <p>
        If I stop Portfolio Builder for good, I will tell account holders by email at least 30 days before, so that they
        can save their data.
      </p>

      <h2>Client work</h2>
      <p>
        Nothing on this site is an offer or a quote. Paid work is covered by its own written agreement, which says
        what will be delivered, when and at what price.
      </p>

      <h2>No guarantees</h2>
      <p>
        The site, its articles and Portfolio Builder are provided as they are. Portfolio Builder may be unavailable at
        times, change or lose data, so keep your own copy of anything important. Articles are general information, so check that they fit
        your case before relying on them. As far as the law allows, Anmol Mehta isn&apos;t liable for losses that come
        from using them.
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
