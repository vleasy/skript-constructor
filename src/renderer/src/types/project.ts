export interface Project {
  id: string
  name: string
  createdAt: number
  updatedAt: number
  config?: {
    intents: string[]
  }
  modules?: string[]
  status?: string
}

export interface SaveData {
  project: Project
  nodes: any[]
  edges: any[]
}
