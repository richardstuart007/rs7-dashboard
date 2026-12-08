'use server'
import { exec } from 'child_process'
import net from 'net'
import path from 'path'

//----------------------------------------------------------------------------------
//  CLEAN_ENV_KEYS — variables to copy from this server's own environment into a
//  launched project's process, on top of the fresh OS environment `cmd`/`wt`
//  supplies on their own.
//
//  Root cause of the original bug: the very first version of this function called
//  exec(cmd) with no `env` option at all, so Node defaulted to full inheritance —
//  the spawned process got rs7-dashboard's entire environment, including
//  Next.js's own internal __NEXT_PROCESSED_ENV=true marker, which told the
//  launched project's `next dev` process to skip loading its own .env because it
//  believed that had already happened (inherited from rs7-dashboard's own
//  startup, not true for the launched project at all).
//
//  Bisection testing (removing candidates in batches, then one at a time, down to
//  passing an empty {}) showed the *contents* of this list don't actually matter —
//  wt/cmd supply their own complete, standard environment to the new tab
//  regardless. What matters is simply passing an explicit `env` option to exec()
//  at all, which is what stops the inheritance above from happening in the first
//  place. Left empty, since nothing here was found to be necessary.
//----------------------------------------------------------------------------------
const CLEAN_ENV_KEYS: string[] = []

//----------------------------------------------------------------------------------
//  launchScriptPath — path to a project+variant's .bat launch script. The script
//  itself is created as a one-off step when a project is added to apps.ts, not by
//  this function — this only computes where it lives. Filename includes the script
//  variant so projects with multiple variants (locallocal/localdev/localprod) each
//  have their own file.
//----------------------------------------------------------------------------------
function launchScriptPath(projectPath: string, script: string): string {
  const folderName = path.basename(projectPath)
  return path.join(process.cwd(), 'scripts', `${folderName}-${script}.bat`)
}

//----------------------------------------------------------------------------------
//  startDevServer — opens a Windows Terminal tab running npm run <script>
//----------------------------------------------------------------------------------
export async function startDevServer(projectPath: string, script: string, name: string, tabColor?: string): Promise<void> {
  if (process.env.NEXT_PUBLIC_APPENV_ISDEV !== 'true') return

  const cleanEnv: NodeJS.ProcessEnv = { NODE_ENV: process.env.NODE_ENV }
  for (const key of CLEAN_ENV_KEYS) {
    const value = process.env[key]
    if (value !== undefined) cleanEnv[key] = value
  }

  const scriptPath = launchScriptPath(projectPath, script)
  const tabColorArg = tabColor ? `--tabColor "${tabColor}" ` : ''
  const cmd = `wt new-tab ${tabColorArg}--title "${name} (${script})" -- cmd /k "${scriptPath}"`
  exec(cmd, { env: cleanEnv })
}

//----------------------------------------------------------------------------------
//  openInExplorer — opens Windows Explorer at the given project path
//----------------------------------------------------------------------------------
export async function openInExplorer(projectPath: string): Promise<void> {
  if (process.env.NEXT_PUBLIC_APPENV_ISDEV !== 'true') return

  exec(`explorer "${projectPath}"`)
}

//----------------------------------------------------------------------------------
//  openInVSCode — opens a VS Code window at the given project path
//----------------------------------------------------------------------------------
export async function openInVSCode(projectPath: string): Promise<void> {
  if (process.env.NEXT_PUBLIC_APPENV_ISDEV !== 'true') return

  exec(`code "${projectPath}"`)
}

//----------------------------------------------------------------------------------
//  checkPort — returns true if something is listening on the given localhost port
//----------------------------------------------------------------------------------
export async function checkPort(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = net.createConnection({ host: '127.0.0.1', port })
    const timer = setTimeout(() => { socket.destroy(); resolve(false) }, 500)
    socket.on('connect', () => { clearTimeout(timer); socket.destroy(); resolve(true) })
    socket.on('error', () => { clearTimeout(timer); resolve(false) })
  })
}
