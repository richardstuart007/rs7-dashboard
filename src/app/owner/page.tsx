'use client'

//==============================================================================================
//  1) DESCRIPTION
//    OwnerPage — dev-only admin dashboard; renders the Production and Other app
//    sections as compact card grids plus the interactive Localhost section with
//    per-variant port status and dev-server Start buttons.
//
//  3) CHANGE HISTORY
//    2026-12-26 — heading, Production and Localhost names show the RS7 brand (BrandName);
//                 Localhost names are black instead of each project's colour; Windows
//                 Terminal tab titles start with RS7
//    2026-12-26 — Production box shows a link to each privacy policy page (the only
//                 place they are linked from)
//    2026-12-26 — Production box also links to the unlisted /android-test page,
//                 opening in the same tab
//==============================================================================================
import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import AppCard from '@/components/AppCard'
import BrandName from '@/components/BrandName'
import type { AppConfig } from '@/config/apps'
import { productionApps, devApps, otherApps } from '@/config/apps'
import { startDevServer, checkPort, openInExplorer, openInVSCode } from '@/app/actions/devServer'
import { privacyPolicies } from '@/config/privacyPolicies'
import { BRAND_PREFIX } from '@/lib/constants'
import { MyButton } from 'rs7-shared/MyButton'
import MyBox from 'rs7-shared/MyBox'

//
//  Link-look overrides for MyButton: no height/padding, transparent background, underline on hover
//
const linkButtonClass = 'h-auto md:h-auto px-0 md:px-0 bg-transparent hover:bg-transparent hover:underline'
const appNameLinkClass = `${linkButtonClass} text-sm font-medium`
const projectPathLinkClass = `${linkButtonClass} text-blue-600`

//
//  One link per privacy policy page. appName holds the store name ("rs7 Bridge Quiz");
//  its lowercase brand is dropped because BrandName adds the red RS7
//
const privacyLinks = privacyPolicies.map((policy) => ({
  href: `/privacy/${policy.slug}`,
  label: `${policy.appName.replace(new RegExp(`^${BRAND_PREFIX} `, 'i'), '')} privacy policy`,
}))

//
//  Look of the links under the Production cards (Android Test and the privacy policies)
//
const productionLinkClass = 'inline-block mt-3 mr-4 text-xs hover:underline'

export default function OwnerPage() {
  return (
    <main className='px-6 py-10'>
      <h1 className='text-xl font-semibold mb-8 text-center'><BrandName name='Admin Dashboard' /></h1>
      <Section title='Production' apps={productionApps} showBrandPrefix>
        <Link href='/android-test' className={productionLinkClass}>
          <BrandName name='Android Test' />
        </Link>
        {privacyLinks.map((link) => (
          <a key={link.href} href={link.href} target='_blank' rel='noreferrer' className={productionLinkClass}>
            <BrandName name={link.label} />
          </a>
        ))}
      </Section>
      <Section title='Other' apps={otherApps} />
      <DevSection apps={devApps} />
    </main>
  )
}

//----------------------------------------------------------------------------------------------
//  Section — generic section for production and other apps
//    Params:  title           — section heading
//             apps            — the app configs to render, one compact AppCard each
//             showBrandPrefix — defaults to false; true shows RS7 before each app name
//             children        — optional content below the cards
//----------------------------------------------------------------------------------------------
function Section({
  title,
  apps,
  showBrandPrefix = false,
  children,
}: {
  title: string
  apps: AppConfig[]
  showBrandPrefix?: boolean
  children?: React.ReactNode
}) {
  return (
    <MyBox className='mb-10 bg-white shadow-sm'>
      <h2 className='text-xs font-bold uppercase tracking-widest text-green-600 mb-3'>{title}</h2>
      <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3'>
        {apps.map((app) => (
          <AppCard key={`${app.category}-${app.name}-${app.url}`} app={app} compact showBrandPrefix={showBrandPrefix} />
        ))}
      </div>
      {children}
    </MyBox>
  )
}

//----------------------------------------------------------------------------------------------
//  DevSection — renders dev apps as a list with per-variant port status and Start buttons
//----------------------------------------------------------------------------------------------
function DevSection({ apps }: { apps: AppConfig[] }) {
  const [running, setRunning] = useState<Record<number, boolean>>({})

  const pollPorts = useCallback(async () => {
    const results: Record<number, boolean> = {}
    await Promise.all(
      apps.flatMap((app) =>
        (app.variants ?? []).map(async (v) => {
          results[v.port] = await checkPort(v.port)
        })
      )
    )
    setRunning(results)
  }, [apps])

  useEffect(() => { pollPorts() }, [pollPorts])

  async function handleStart(projectPath: string, script: string, name: string, color?: string) {
    await startDevServer(projectPath, script, name, color)
    setTimeout(pollPorts, 5000)
  }

  return (
    <MyBox className='mb-10 bg-white shadow-sm'>
      <div className='flex items-center gap-4 mb-3'>
        <h2 className='text-xs font-bold uppercase tracking-widest text-green-600'>Localhost</h2>
        <MyButton onClick={pollPorts} overrideClass='h-auto md:h-auto px-3 py-1 rounded bg-blue-600 hover:bg-blue-700 font-medium'>
          Refresh Server Status
        </MyButton>
      </div>
      <table className='text-sm border-separate border-spacing-y-1'>
        <thead>
          <tr className='text-xs font-semibold uppercase tracking-widest text-gray-400'>
            <th className='text-left pb-1 pr-4'>VSCode</th>
            <th className='text-left pb-1 pr-4'>Windows Explorer</th>
            <th className='text-left pb-1 pr-4'>GitHub</th>
            <th className='text-left pb-1 pr-4'>Vercel</th>
            <th className='text-left pb-1 pr-2'>Local</th>
            <th className='text-left pb-1 pr-2'>Dev</th>
            <th className='text-left pb-1'>Prod</th>
          </tr>
        </thead>
        <tbody>
          {apps.map((app) => {
            const githubUrl = app.githubRepo ? `https://github.com/richardstuart007/${app.githubRepo}` : undefined
            const vercelUrl = app.vercelProject ? `https://vercel.com/richardstuart007s-projects/${app.vercelProject}` : undefined
            const terminalName = `${BRAND_PREFIX} ${app.name}`
            return (
              <tr key={`dev-${app.name}`}>
                <td className='py-1 pr-4 align-top text-sm font-medium whitespace-nowrap'>
                  {app.projectPath ? (
                    <MyButton onClick={() => openInVSCode(app.projectPath!)} overrideClass={appNameLinkClass}>
                      <BrandName name={app.name} />
                    </MyButton>
                  ) : (
                    <BrandName name={app.name} />
                  )}
                </td>
                <td className='py-1 pr-4 align-top text-xs whitespace-nowrap'>
                  {app.projectPath ? (
                    <MyButton onClick={() => openInExplorer(app.projectPath!)} overrideClass={projectPathLinkClass}>
                      {app.projectPath}
                    </MyButton>
                  ) : (
                    <span className='text-gray-400'>{app.projectPath}</span>
                  )}
                </td>
                <td className='py-1 pr-4 align-top text-xs whitespace-nowrap'>
                  {githubUrl && (
                    <a href={githubUrl} title={githubUrl} target='_blank' rel='noreferrer' className='text-blue-600 hover:underline'>
                      {app.githubRepo}
                    </a>
                  )}
                </td>
                <td className='py-1 pr-4 align-top text-xs whitespace-nowrap'>
                  {vercelUrl && (
                    <a href={vercelUrl} title={vercelUrl} target='_blank' rel='noreferrer' className='text-blue-600 hover:underline'>
                      {app.vercelProject}
                    </a>
                  )}
                </td>
                {(['locallocal', 'localdev', 'localprod'] as const).map((script) => {
                  const v = (app.variants ?? []).find((v) => v.script === script)
                  if (!v) return <td key={script} className='py-1 pr-2' />
                  const isRunning = running[v.port] ?? false
                  return (
                    <td key={script} className='py-1 pr-2 align-top'>
                      <div className='flex items-center gap-1.5 px-2 py-1 rounded border border-gray-200 bg-white text-xs w-fit'>
                        <span className={`w-2 h-2 rounded-full flex-none ${isRunning ? 'bg-green-500' : 'bg-gray-300'}`} />
                        {isRunning ? (
                          <a href={`http://localhost:${v.port}`} target='_blank' rel='noreferrer'
                            className='text-blue-600 hover:underline'>
                            Tab:{v.port}
                          </a>
                        ) : (
                          <span className='text-gray-500'>Server:{v.port}</span>
                        )}
                        {!isRunning && app.projectPath && (
                          <MyButton onClick={() => handleStart(app.projectPath!, v.script, terminalName, app.color)}
                            overrideClass='ml-1 h-auto md:h-auto px-1.5 md:px-1.5 py-0.5 rounded bg-gray-100 hover:bg-blue-100 hover:text-blue-700 text-gray-600'>
                            ▶ Start
                          </MyButton>
                        )}
                      </div>
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </MyBox>
  )
}
