// Work context is distinct from employer history. Classification is centralised
// here so the archive and homepage use the same labels.
export const WORK_TYPES = [
  { id: "all", label: "All" },
  { id: "product", label: "Products" },
  { id: "client", label: "Client work" },
  { id: "independent", label: "Independent" },
  { id: "experiment", label: "Experiments" },
  { id: "other", label: "Other" },
];

const TYPE_BY_ID = {
  bench: "independent",
  moments: "independent",
  "amebo-archive": "independent",
  "globachain-merchant": "client",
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
  return WORK_TYPES.find((item) => item.id === type)?.label || "Other";
}
