/*
 * Project tags come in three kinds, used only to order them on a card:
 * domain (the problem space), then skill (methods), then tool (stack).
 */

export const TagKind = {
  DOMAIN: 'domain',
  SKILL: 'skill',
  TOOL: 'tool',
} as const;

export type TagKindValue = (typeof TagKind)[keyof typeof TagKind];

const tagKinds: Record<string, TagKindValue> = {
  // Domains
  Weather: TagKind.DOMAIN,
  ERA5: TagKind.DOMAIN,
  Energy: TagKind.DOMAIN,
  'Ad Tech': TagKind.DOMAIN,
  Recruiting: TagKind.DOMAIN,
  'Job Candidate Matching': TagKind.DOMAIN,
  Training: TagKind.DOMAIN,

  // Skills and methods
  ML: TagKind.SKILL,
  'Deep Learning': TagKind.SKILL,
  LLM: TagKind.SKILL,
  Retrieval: TagKind.SKILL,
  Embeddings: TagKind.SKILL,
  'Fine-tuning': TagKind.SKILL,
  Personalization: TagKind.SKILL,
  'Data Curation': TagKind.SKILL,
  'Data Labeling': TagKind.SKILL,
  ARCO: TagKind.SKILL,
  'Evals & Tracing': TagKind.SKILL,
  Tracing: TagKind.SKILL,

  // Tools, services and languages
  Python: TagKind.TOOL,
  Scala: TagKind.TOOL,
  'Claude Code': TagKind.TOOL,
  'Claude Routines': TagKind.TOOL,
  xarray: TagKind.TOOL,
  Dask: TagKind.TOOL,
  NetCDF: TagKind.TOOL,
  GRIB: TagKind.TOOL,
  Zarr: TagKind.TOOL,
  Icechunk: TagKind.TOOL,
  Arraylake: TagKind.TOOL,
  AWS: TagKind.TOOL,
  Coiled: TagKind.TOOL,
  Snowflake: TagKind.TOOL,
  metaflow: TagKind.TOOL,
  qdrant: TagKind.TOOL,
  langfuse: TagKind.TOOL,
  pytorch: TagKind.TOOL,
  tensorflow: TagKind.TOOL,
  'scikit-learn': TagKind.TOOL,
  mlflow: TagKind.TOOL,
  Streamlit: TagKind.TOOL,
};

const kindOrder: TagKindValue[] = [TagKind.DOMAIN, TagKind.SKILL, TagKind.TOOL];

const kindOf = (label: string): TagKindValue =>
  tagKinds[label] ?? TagKind.TOOL;

/** Domain tags first, then skills, then tools; author order kept within a kind. */
export const sortTags = (labels: string[]): string[] =>
  [...labels].sort(
    (a, b) => kindOrder.indexOf(kindOf(a)) - kindOrder.indexOf(kindOf(b))
  );
