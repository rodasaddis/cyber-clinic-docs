import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'content');

export function getContentSlugs(section) {
  const sectionDir = path.join(contentDirectory, section);
  if (!fs.existsSync(sectionDir)) return [];
  return fs
    .readdirSync(sectionDir)
    .filter((f) => f.endsWith('.mdx') || f.endsWith('.md'))
    .map((f) => f.replace(/\.(mdx|md)$/, ''));
}

export function getContentBySlug(section, slug) {
  const filePath = path.join(contentDirectory, section, `${slug}.mdx`);
  const fallbackPath = path.join(contentDirectory, section, `${slug}.md`);

  let fullPath = filePath;
  if (!fs.existsSync(fullPath)) {
    fullPath = fallbackPath;
  }
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    frontmatter: {
      title: data.title || slug,
      description: data.description || '',
      lastUpdated: data.lastUpdated || null,
      tags: data.tags || [],
      difficulty: data.difficulty || null,
      author: data.author || 'Towson Cyber Clinic Team',
      ...data,
    },
    content,
    slug,
    section,
  };
}

export function getAllContent() {
  const sections = [
    'getting-started',
    'operations',
    'security',
    'playbooks',
    'tools',
    'team',
    'training',
  ];

  const allContent = [];

  for (const section of sections) {
    const sectionDir = path.join(contentDirectory, section);
    if (!fs.existsSync(sectionDir)) continue;

    const slugs = getContentSlugs(section);
    for (const slug of slugs) {
      const data = getContentBySlug(section, slug);
      if (data) {
        allContent.push({
          ...data.frontmatter,
          slug,
          section,
          href: `/${section}${slug === 'index' ? '' : `/${slug}`}`,
        });
      }
    }
  }

  return allContent;
}

export function buildSearchIndex() {
  return getAllContent().map((item) => ({
    title: item.title,
    description: item.description,
    href: item.href,
    section: item.section,
    tags: item.tags,
  }));
}
