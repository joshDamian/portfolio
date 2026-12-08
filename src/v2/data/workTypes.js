// Ownership labels are intentionally conservative. Add a project here only
// when its relationship is known; unknown entries remain in "Other projects".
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
};

export function projectType(project) {
  const id = project.id || project.name.toLowerCase().replaceAll(" ", "-");
  return TYPE_BY_ID[id] || "other";
}

export function projectTypeLabel(project) {
  const type = projectType(project);
  return WORK_TYPES.find((item) => item.id === type)?.label || "Other projects";
}
