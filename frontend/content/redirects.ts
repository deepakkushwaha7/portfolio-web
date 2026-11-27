/**
 * Posts from the previous site (deepakkushwaha.tech). Each old URL redirects
 * permanently to the closest current page so no inbound link or index entry
 * lands on a 404. Kept free of imports so next.config.ts can load it.
 */
export const LEGACY_POST_REDIRECTS: Record<string, string> = {
  'llm-observability-eval-pipelines': '/expertise/llmops-cost-governance',
  'django-fastapi-ai-backends': '/expertise/ai-agents',
  'vector-database-comparison-2025': '/expertise/rag-systems',
  'multi-agent-systems-langgraph': '/expertise/ai-agents',
  'building-rag-pipelines-at-scale': '/expertise/rag-systems',
  'ai-native-product-architecture': '/expertise/agentic-sdlc',
  'engineering-leadership-remote-india': '/about',
  'langchain-vs-llamaindex-2025': '/expertise/rag-systems',
  'kubernetes-for-ml-workloads': '/expertise/llmops-cost-governance',
  'mock-interview-system-design-guide': '/mock-interview',
}
