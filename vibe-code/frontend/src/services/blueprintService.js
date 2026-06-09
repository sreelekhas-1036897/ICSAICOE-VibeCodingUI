/**
 * Blueprint Service
 * -----------------
 * All blueprint data fetching lives here.
 * Components never touch fetch() or dummyData directly.
 *
 * When backend is ready:
 *   - Remove the fallback import
 *   - Uncomment the fetch() calls
 */

import { projects, fileTree } from '../data/dummyData'

const API_BASE = 'http://localhost:8000/api'

// GET /api/blueprints
export async function getBlueprints() {
  try {
    const res = await fetch(`${API_BASE}/blueprints`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } catch {
    // Backend not ready yet — fall back to local dummy data
    console.warn('[blueprintService] API unavailable, using dummy data')
    return projects
  }
}

// GET /api/blueprints/:id/files
export async function getBlueprintFiles(blueprintId) {
  try {
    const res = await fetch(`${API_BASE}/blueprints/${blueprintId}/files`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const files = await res.json()
    // Fall back to dummy if backend returns empty (stub endpoint)
    if (!files || files.length === 0) {
      console.warn('[blueprintService] Backend returned empty files, using dummy data')
      return fileTree
    }
    return files
  } catch {
    console.warn('[blueprintService] API unavailable, using dummy file tree')
    return fileTree
  }
}
