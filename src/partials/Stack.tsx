import { Section } from 'astro-boilerplate-components';

// Plain, crawlable text naming the tools people search for. Each row says
// what the tool is used for, so the list reads as experience, not keywords.
const stackRows = [
  {
    label: 'Data',
    items:
      'ERA5 reanalysis, ECMWF IFS and ENS forecasts, numerical weather prediction (NWP) output, AI weather prediction (AIWP) models, GOES and EUMETSAT satellite imagery',
  },
  {
    label: 'Formats',
    items:
      'NetCDF and GRIB in, cloud-native Zarr and Icechunk out: analysis-ready, cloud-optimized (ARCO) datasets with versioned, transactional updates',
  },
  {
    label: 'Compute',
    items:
      'xarray, Dask and Zax for parallel array processing, Coiled for elastic cloud clusters, GPUs for low-latency AI inference',
  },
  {
    label: 'Platforms',
    items:
      'Earthmover Arraylake, AWS S3, Hugging Face, GitHub Actions for scheduled pipelines',
  },
];

const Stack = () => (
  <Section title="Stack">
    <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[8rem_1fr]">
      {stackRows.map((row) => (
        <div key={row.label} className="contents">
          <dt className="font-semibold text-gray-100">{row.label}</dt>
          <dd className="text-gray-300">{row.items}</dd>
        </div>
      ))}
    </dl>
    <p className="mt-4 text-sm text-gray-300">
      Freelancing remotely for clients worldwide.
    </p>
  </Section>
);

export { Stack };
