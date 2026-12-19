import { projects, getProjectBySlug } from '@/lib/projects';
import type { Project } from '@/lib/projects';

describe('projects data', () => {
  it('exports an array of 4 projects', () => {
    expect(projects).toHaveLength(4);
  });

  it('each project has required fields', () => {
    projects.forEach((p: Project) => {
      expect(p.slug).toBeTruthy();
      expect(p.title).toBeTruthy();
      expect(p.domain).toBeTruthy();
      expect(p.description).toBeTruthy();
      expect(p.stack.length).toBeGreaterThan(0);
      expect(['emerald', 'blue', 'violet', 'amber']).toContain(p.accentColor);
      expect(p.badge).toBeTruthy();
    });
  });

  it('slugs match expected project pages', () => {
    const slugs = projects.map((p) => p.slug);
    expect(slugs).toContain('traffic-prediction');
    expect(slugs).toContain('healthcare-dwh');
    expect(slugs).toContain('rastaclear');
    expect(slugs).toContain('toolrl-schema-robustness');
  });
});

describe('getProjectBySlug', () => {
  it('returns the matching project for a valid slug', () => {
    const project = getProjectBySlug('traffic-prediction');
    expect(project).toBeDefined();
    expect(project?.slug).toBe('traffic-prediction');
  });

  it('returns undefined for an unknown slug', () => {
    expect(getProjectBySlug('does-not-exist')).toBeUndefined();
  });
});
