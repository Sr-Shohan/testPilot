import { NextResponse } from "next/server";
import { getAllSkills, getSkillMarkdown } from "@/lib/skills";

export const dynamic = "force-static";

/** Pre-generate the route for every known skill so it works on static hosts. */
export function generateStaticParams() {
  return getAllSkills().map((skill) => ({ slug: skill.slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: { slug: string } },
) {
  const markdown = getSkillMarkdown(params.slug);

  if (markdown === null) {
    return NextResponse.json(
      { error: `Skill "${params.slug}" not found` },
      { status: 404 },
    );
  }

  return new NextResponse(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `attachment; filename="${params.slug}-SKILL.md"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
