import { Section } from 'astro-boilerplate-components';

const link = 'font-medium text-cyan-400 hover:text-cyan-300';

const CTA = () => (
  <Section title="Get in touch">
    <p className="text-gray-300">
      You have a data problem? Email me or message me on LinkedIn.
    </p>
    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
      <a
        className={link}
        href="mailto:draaronspring@proton.me"
        data-goatcounter-click="contact-email"
        data-goatcounter-title="Contact: Email"
      >
        Email
      </a>
      <a
        className={link}
        href="https://www.linkedin.com/in/springaaron/"
        target="_blank"
        rel="noopener noreferrer"
        data-goatcounter-click="contact-linkedin"
        data-goatcounter-title="Contact: LinkedIn"
      >
        LinkedIn
      </a>
      <a
        className={link}
        href="https://github.com/aaronspring"
        target="_blank"
        rel="noopener noreferrer"
        data-goatcounter-click="contact-github"
        data-goatcounter-title="Contact: GitHub"
      >
        GitHub
      </a>
    </div>
  </Section>
);

export { CTA };
