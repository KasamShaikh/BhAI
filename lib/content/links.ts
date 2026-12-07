import { getProject } from "./projects";
import { getTopic } from "./topics";
import type { PathStep } from "./paths";

export type StepLink = { href: string; label: string; external: boolean };

export function resolveStep(step: PathStep): StepLink | null {
  if (step.topic) {
    const topic = getTopic(step.topic);
    if (topic) return { href: `/learn/${topic.slug}/`, label: `Lesson: ${topic.title}`, external: false };
  }
  if (step.project) {
    const project = getProject(step.project);
    if (project) return { href: `/build/${project.slug}/`, label: `Project: ${project.title}`, external: false };
  }
  if (step.resource) {
    return { href: step.resource.url, label: `${step.resource.title} (${step.resource.source})`, external: true };
  }
  return null;
}

export const askLink = (question: string) => `/ask/?q=${encodeURIComponent(question)}`;
