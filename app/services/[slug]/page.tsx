import { notFound } from "next/navigation";
import { getServiceBySlug, services } from "@/lib/services";
import { getServiceContent } from "@/lib/service-content";
import { buildMetadata } from "@/lib/metadata";
import { ServicePageLayout } from "@/components/service-page-layout";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  const content = getServiceContent(slug);
  if (!service || !content) return {};
  return buildMetadata({
    title: content.seoTitle,
    description: content.metaDescription,
    path: `/services/${slug}`,
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  return <ServicePageLayout service={service} />;
}