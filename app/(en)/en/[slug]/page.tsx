import { articleRoute, articleParams } from "@/lib/routes";

export const dynamicParams = false;
export function generateStaticParams() { return articleParams("en"); }

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return articleRoute("en", slug);
}
