import { createFromSource } from "fumadocs-core/search/server";
import { source } from "@/lib/source";

// Static export: the search index is written at build time and the client reads it as a file.
export const dynamic = "force-static";

export const { staticGET: GET } = createFromSource(source);
