'use client';

import { notFound } from 'next/navigation';
import dynamic from 'next/dynamic';
import { LanguageProvider } from '@/hooks/useLanguage';
import { projects } from '@/data/projects';
import ProjectDetail from '@/components/projects/ProjectDetail';
import SmoothScroll from '@/components/motion/SmoothScroll';
import ScrollProgress from '@/components/motion/ScrollProgress';

const CustomCursor = dynamic(() => import('@/components/motion/CustomCursor'), {
  ssr: false,
});

export default function ProjectPageContent({ slug }: { slug: string }) {
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <LanguageProvider>
      <CustomCursor />
      <SmoothScroll>
        <ScrollProgress />
        <ProjectDetail project={project} />
      </SmoothScroll>
    </LanguageProvider>
  );
}
