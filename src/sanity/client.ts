import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "lg2o9mbf",
  dataset: "production",
  apiVersion: "2026-05-15",
  useCdn: false,
});