import { HeroAvatar, Section } from 'astro-boilerplate-components';

// Inline links in the hero carry the accent colour alone — no arrow, so the
// prose still reads as a sentence rather than a list of calls to action.
const link = 'text-cyan-400 hover:text-cyan-300';

const Hero = () => (
  <Section>
    <HeroAvatar
      title="Hi, I'm Aaron Spring."
      description={
        <>
          <p className="text-xl font-semibold text-gray-100">
            I help weather &amp; climate startups turn terabytes of forecast
            data into{' '}
            <a className={link} href="/#value-geospatial">fast, affordable cloud data products</a>.
          </p>
          <p className="mt-4">
            10 years building data systems, from climate research at the{' '}
            <a className={link} href="/work/">Max Planck Institute</a> (with{' '}
            <a className={link} href="/work/#wmo">WMO</a> and{' '}
            <a className={link} href="/work/#wmo">ECMWF</a>) to production ML at{' '}
            <a className={link} href="/work/">XING</a>. Today I freelance for
            startups like{' '}
            <a className={link} href="/work/">Earthmover</a>, where I build
            joint projects with{' '}
            <a className={link} href="/work/">Hugging Face</a> and{' '}
            <a className={link} href="/work/">NVIDIA</a>.
          </p>
          <p className="mt-4">
            Freelancer based in Hamburg, Germany.{' '}
            <a className={link} href="/#contact">Get in touch</a>
          </p>
        </>
      }
      avatar={
        <img
          className="h-52 w-52 rounded-full object-cover"
          src="/assets/images/profile.jpeg"
          alt="Aaron Spring"
          width={208}
          height={208}
          loading="eager"
          fetchPriority="high"
        />
      }
      socialButtons={null}
    />
  </Section>
);

export { Hero };
