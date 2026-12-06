import { Blocks } from './Blocks'

/** How a CMS page looks. Used by the public page and by the admin preview, so they always match. */
export function PageView({ page, searchParams }: { page: any; searchParams?: Record<string, string | undefined> }) {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <h1>{page.title || 'Untitled page'}</h1>
          <div className="h2-bar" style={{ marginTop: 16 }} />
          {page.intro ? <p>{page.intro}</p> : null}
        </div>
      </div>
      <div className="wrap blocks">
        <Blocks blocks={page.sections} searchParams={searchParams} />
      </div>
    </>
  )
}
