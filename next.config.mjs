import createMDX from "@next/mdx";
import remarkGfm from "remark-gfm";
import rehypeGlueBackref from "./src/lib/rehype-glue-backref.mjs";
import rehypeSidenotes from "./src/lib/rehype-sidenotes.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {};

const withMDX = createMDX({ options: { remarkPlugins: [[remarkGfm, { singleTilde: false }]], rehypePlugins: [rehypeSidenotes, rehypeGlueBackref] } });

export default withMDX(nextConfig);
