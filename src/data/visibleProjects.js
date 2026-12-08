import allProjects from "./projects.json";

// An entry with "hidden": true stays in projects.json but is not listed,
// linked or routable until the flag is removed.
export default allProjects.filter((project) => !project.hidden);
