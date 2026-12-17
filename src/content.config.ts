import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// src/content는 별도 원천에서 `npm run sync`로 복사된 결과이므로 직접 고치지 않는다.
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    // 메인 카드 전용. 비우면 title·stack을 그대로 쓴다
    cardTitle: z.string().optional(),
    cardStack: z.array(z.string()).optional(),
    summary: z.string(), // 메인 카드 요약 전용
    lede: z.string().optional().default(''),
    did: z.string().optional().default(''),
    covers: z
      .array(z.object({ src: z.string(), alt: z.string().min(1), caption: z.string().optional().default('') }))
      .optional()
      .default([]),
    code: z.string(),
    short: z.string(),
    period: z.string(),
    kind: z.string(),
    team: z.string(),
    role: z.string(),
    stack: z.array(z.string()),
    featured: z.boolean(),
    order: z.number(),
    badge: z.string().optional().default(''),
    links: z
      .object({ github: z.string().url().optional(), tistory: z.string().url().optional() })
      .optional()
      .default({}),
  }),
});

const site = defineCollection({
  loader: glob({ pattern: 'site.md', base: './src/content/site' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    links: z.object({
      github: z.string().url(),
      tistory: z.string().url(),
      email: z.string().optional().default(''),
    }),
    about: z.array(z.string()),
    timeline: z.array(
      z.object({
        period: z.string(),
        kind: z.enum(['edu', 'project', 'award']),
        title: z.string(),
        detail: z.string().optional(),
        project: z.string().optional(),
      }),
    ),
    certs: z.array(z.string()),
    skills: z.array(
      z.object({
        group: z.string(),
        items: z.array(
          z.object({ name: z.string(), note: z.string(), projects: z.array(z.string()) }),
        ),
      }),
    ),
  }),
});

export const collections = { projects, site };
