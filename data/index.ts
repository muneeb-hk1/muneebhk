import portfolio from "./portfolio.json";

export const data = portfolio;
export const selectedWork = portfolio.projects.filter((project) => project.slug !== "shipsafer");
