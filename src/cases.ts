import { getCollection } from 'astro:content';
import { splitCaseId, type Lang } from './i18n';

export const getCases = async (lang: Lang) => {
  const entries = await getCollection('cases', (entry) => splitCaseId(entry.id).lang === lang);
  return entries
    .map((entry) => ({ entry, slug: splitCaseId(entry.id).slug }))
    .sort((a, b) => a.entry.data.order - b.entry.data.order);
};
