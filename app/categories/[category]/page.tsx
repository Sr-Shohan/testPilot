import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SkillCard from "@/components/SkillCard";
import {
  ALL_CATEGORIES,
  CATEGORY_META,
  getSkillsByCategory,
} from "@/lib/skills";
import { categorySlug } from "@/lib/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_CATEGORIES.map((category) => ({
    category: categorySlug(category),
  }));
}

function resolveCategory(slug: string): string | null {
  return ALL_CATEGORIES.find((c) => categorySlug(c) === slug) ?? null;
}

export function generateMetadata({
  params,
}: {
  params: { category: string };
}): Metadata {
  const category = resolveCategory(params.category);
  if (!category) return { title: "Category not found" };
  return {
    title: `${category} Skills`,
    description:
      CATEGORY_META[category]?.description ??
      `Browse ${category} QA skills for AI coding agents.`,
  };
}

export default function CategoryPage({
  params,
}: {
  params: { category: string };
}) {
  const category = resolveCategory(params.category);
  if (!category) notFound();

  const skills = getSkillsByCategory(category);
  const description = CATEGORY_META[category]?.description ?? "";

  return (
    <div className="container-page py-10">
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted-soft">
        <Link href="/" className="hover:text-accent">
          Home
        </Link>
        <span>/</span>
        <Link href="/#categories" className="hover:text-accent">
          Categories
        </Link>
        <span>/</span>
        <span className="text-muted">{category}</span>
      </nav>

      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {category} Skills
        </h1>
        {description && (
          <p className="mt-2 max-w-2xl text-muted">{description}</p>
        )}
        <p className="mt-3 font-mono text-sm text-muted-soft">
          {skills.length} {skills.length === 1 ? "skill" : "skills"}
        </p>
      </header>

      {skills.length === 0 ? (
        <div className="card flex flex-col items-center justify-center gap-2 p-16 text-center">
          <p className="text-lg font-medium text-white">
            No skills in this category yet
          </p>
          <p className="text-sm text-muted">
            Check back soon, or browse all available skills.
          </p>
          <Link href="/skills" className="btn btn-secondary mt-2">
            Browse all skills
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <SkillCard key={skill.slug} skill={skill} />
          ))}
        </div>
      )}
    </div>
  );
}
