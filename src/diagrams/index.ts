import type { Lang } from '../i18n';
import { aiAgent } from './ai-agent';
import { automationEngine } from './automation-engine';
import { documentAnalysis } from './document-analysis';
import { oauth } from './oauth';
import type { SequenceSpec } from './types';

/** Diagrams by case slug. A case without an entry simply shows no diagram. */
export const diagrams: Record<string, Record<Lang, SequenceSpec>> = {
  oauth,
  'automation-engine': automationEngine,
  'document-analysis': documentAnalysis,
  'ai-agent': aiAgent,
};
