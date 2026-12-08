// Work ownership is classified separately from the employer timeline.
// Blocverse client engagements stay projects, not separate jobs.
export const WORK_TYPES = [
  { id: "all", label: "Everything" },
  { id: "product", label: "Products" },
  { id: "client", label: "Client work" },
  { id: "independent", label: "Independent" },
  { id: "other", label: "Other projects" },
];

const TYPE_BY_ID = {
  bench: "independent",
  "amebo-archive": "independent",
  useazza: "product",
  "globachain-merchant": "client",
  "globachain-on/off-ramp-widget": "client",
  taas: "client",
  "shiga-digital": "client",
  plotpeer: "client",
  mintero: "client",
  "duo-wallet": "client",
  uwazi: "client",
  tixhive: "client",
  "african-valuables-collective": "client",
  solsmurfs: "client",
};

export function projectType(project) {
  const id = project.id || project.name.toLowerCase().replaceAll(" ", "-");
  return TYPE_BY_ID[id] || "other";
}

export function projectTypeLabel(project) {
  const type = projectType(project);
  return WORK_TYPES.find((item) => item.id === type)?.label || "Other projects";
}
