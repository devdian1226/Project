import { notFound } from "next/navigation";
import { DEVDIAN_URL, getTool, tools } from "@/lib/tools";

export function generateStaticParams() {
  return tools.map((tool) => ({ tool: tool.slug }));
}

export default async function ToolPage({ params }) {
  const { tool: slug } = await params;
  if (!getTool(slug)) notFound();

  return (
    <a href={DEVDIAN_URL} target="_blank" rel="noopener noreferrer">
      devdian.pages.dev
    </a>
  );
}
