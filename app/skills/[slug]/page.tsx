import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SkillDetail from "@/components/SkillDetail";
import { getAllSkills, getSkillBySlug } from "@/lib/skills";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSkills().map((skill) => ({ slug: skill.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const skill = await getSkillBySlug(params.slug);
  if (!skill) return { title: "Skill not found" };

  return {
    title: skill.name,
    description: skill.summary,
    openGraph: {
      title: skill.name,
      description: skill.summary,
      type: "article",
    },
  };
}

export default async function SkillDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const skill = await getSkillBySlug(params.slug);
  if (!skill) notFound();

  return <SkillDetail skill={skill} />;
}
