import { HtmlShell } from "@/components/PageParts";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <HtmlShell lang="id">{children}</HtmlShell>;
}
