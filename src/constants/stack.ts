export type StackItem = {
  id: string
  label: string
  color: string
  icon: string
  src?: string
}

export const stack = [
  { id: 'react', label: 'react', color: 'A8E8F0', icon: 'react' },
  { id: 'typescript', label: 'typescript', color: '9CB8E8', icon: 'typescript' },
  { id: 'javascript', label: 'javascript', color: 'F0E8B8', icon: 'javascript' },
  { id: 'java', label: 'java', color: 'E8C8A8', icon: 'java', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
  { id: 'html', label: 'html', color: 'E8B8B0', icon: 'html5' },
  { id: 'css', label: 'css', color: '9CC0E8', icon: 'css' },
  { id: 'tailwind', label: 'tailwind css', color: '98DCE8', icon: 'tailwindcss' },
  { id: 'vite', label: 'vite', color: 'B8C0F0', icon: 'vite' },
  { id: 'git', label: 'git', color: 'E8B0A8', icon: 'git' },
  { id: 'github', label: 'github', color: 'C8D4E0', icon: 'github' },
  { id: 'figma', label: 'figma', color: 'E8B0B8', icon: 'figma' },
  { id: 'node', label: 'node.js', color: 'A8D8B0', icon: 'nodedotjs' },
  { id: 'sql', label: 'sql', color: '9CB8D8', icon: 'postgresql' },
  { id: 'python', label: 'python', color: '9CB0D8', icon: 'python' },
] as const satisfies readonly StackItem[]

export const skills = stack.map((item) => item.id)

const tagToStackId: Record<string, string> = {
  tailwindcss: 'tailwind',
  ui: 'figma',
  api: 'node',
}

export function getStackIconUrl(item: StackItem, color?: string) {
  if (item.src) return item.src
  return `https://cdn.simpleicons.org/${item.icon}/${color ?? item.color}`
}

export function getStackItemByTag(tag: string): StackItem | undefined {
  const id = tagToStackId[tag] ?? tag
  return stack.find((item) => item.id === id)
}
