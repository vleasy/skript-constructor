import { ipcMain, BrowserWindow } from 'electron'
import { listProjects, getProject, createProject, saveProject, deleteProject } from './project-manager'

export function setupIPC(mainWindow: BrowserWindow): void {
  ipcMain.handle('project:list', () => listProjects())

  ipcMain.handle('project:get', (_event, id: string) => getProject(id))

  ipcMain.handle('project:create', (_event, name: string) => createProject(name))

  ipcMain.handle('project:save', (_event, project: any) => {
    saveProject(project)
    return true
  })

  ipcMain.handle('project:delete', (_event, id: string) => {
    deleteProject(id)
    return true
  })
}
