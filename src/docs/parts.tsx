import { Fragment, type ReactNode, useEffect, useState } from 'react'

const mono = 'font-mono text-[0.9em]'

/** Inline code. Long names may wrap after an underscore, never mid-word. */
export function C({ children }: { children: string }) {
  return (
    <code className={`${mono} box-decoration-clone bg-blush px-1.5 py-0.5 [overflow-wrap:anywhere]`}>
      {children.split(/(?<=_)/).map((part, index) => (
        <Fragment key={index}>
          {index > 0 && <wbr />}
          {part}
        </Fragment>
      ))}
    </code>
  )
}

export function Code({ children }: { children: string }) {
  const [result, setResult] = useState<'copied' | 'failed'>()

  useEffect(() => {
    if (!result) return
    const timer = setTimeout(() => setResult(undefined), 1800)
    return () => clearTimeout(timer)
  }, [result])

  const copy = () =>
    navigator.clipboard.writeText(children).then(
      () => setResult('copied'),
      () => setResult('failed'),
    )

  return (
    <div className="my-5 bg-blush">
      <div className="flex justify-end">
        <button type="button" onClick={copy} className="min-h-11 px-4 text-sm font-medium hover:text-pen">
          <span aria-live="polite">{result === 'copied' ? 'Copied' : result === 'failed' ? "Couldn't copy" : 'Copy'}</span>
        </button>
      </div>
      <pre tabIndex={0} className="overflow-x-auto px-5 pb-5 font-mono text-[0.9375rem] leading-relaxed">
        <code>{children}</code>
      </pre>
    </div>
  )
}

type TableProps = { head: string[]; rows: ReactNode[][] }

/** On phones each row becomes a block, with the column names repeated as labels. */
export function Table({ head, rows }: TableProps) {
  return (
    <table className="my-5 w-full border-b border-rule text-left max-md:block">
      <thead className="max-md:sr-only">
        <tr>
          {head.map((label) => (
            <th key={label} scope="col" className="pr-6 pb-3 font-bold">
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="max-md:block">
        {rows.map((cells, row) => (
          <tr key={row} className="border-t border-rule align-top max-md:block max-md:py-4">
            {cells.map((cell, column) => (
              <td key={head[column]} className="max-md:block md:py-3.5 md:pr-6">
                {column > 0 && head.length > 2 && <span className="text-soft md:hidden">{head[column]}: </span>}
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function Steps({ children }: { children: ReactNode }) {
  return <ol className="my-5 list-decimal space-y-3 pl-6 marker:font-bold">{children}</ol>
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="my-6 border-y-2 border-ink py-4 font-medium">{children}</p>
}
