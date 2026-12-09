"use client";

import dynamic from "next/dynamic";

/*
 * The Growth form in its own script chunk, like LeadFormLazy: still rendered
 * on the server, so the HTML is the same; its JavaScript hydrates separately
 * and stays out of the first-load bundle.
 */
export const GrowthFormLazy = dynamic(() => import("./GrowthForm").then((m) => m.GrowthForm));
