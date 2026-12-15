import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { EMPTY, isEmpty, mergeProgress, parseProgress, writeProgress } from '../progress.ts'
import { updateProgress, useProgress } from '../progressStore.ts'
import { strings } from '../strings.ts'

/** Progress stays on the device: here it is saved to a file, read from one, or deleted. */
export function ProgressPanel() {
  const progress = useProgress()
  const [message, setMessage] = useState('')
  const [asking, setAsking] = useState(false)
  const file = useRef<HTMLInputElement>(null)
  const empty = isEmpty(progress)
  // Asking and answering replace the buttons: the focus goes to the one that makes sense next
  const keep = useRef<HTMLButtonElement>(null)
  const ask = useRef<HTMLButtonElement>(null)
  const choose = useRef<HTMLButtonElement>(null)
  const asked = useRef(false)
  useEffect(() => {
    if (asking) keep.current?.focus()
    else if (asked.current) (ask.current?.disabled ? choose : ask).current?.focus()
    asked.current = asking
  }, [asking])

  const save = () => {
    const url = URL.createObjectURL(
      new Blob([writeProgress(progress)], { type: 'application/json' }),
    )
    const link = document.createElement('a')
    link.href = url
    link.download = strings.exportName(new Date().toLocaleDateString('sv'))
    link.click()
    URL.revokeObjectURL(url)
  }

  const load = async (e: ChangeEvent<HTMLInputElement>) => {
    const chosen = e.target.files?.[0]
    e.target.value = '' // so the same file can be chosen again
    if (!chosen) return
    const imported = parseProgress(await chosen.text())
    if (imported) updateProgress((p) => mergeProgress(p, imported))
    setMessage(imported ? strings.imported : strings.notProgress)
  }

  return (
    <section aria-labelledby="home-progress">
      <h2 id="home-progress">{strings.progressHeading}</h2>
      <p>{strings.progressNote}</p>
      {asking ? (
        <div
          key="asking"
          className="progress-actions"
          role="group"
          aria-label={strings.deleteQuestion}
        >
          <p>{strings.deleteQuestion}</p>
          <button type="button" ref={keep} onClick={() => setAsking(false)}>
            {strings.deleteCancel}
          </button>
          <button
            type="button"
            onClick={() => {
              updateProgress(() => EMPTY)
              setAsking(false)
              setMessage(strings.deleted)
            }}
          >
            {strings.deleteConfirm}
          </button>
        </div>
      ) : (
        <div key="actions" className="progress-actions">
          <button type="button" onClick={save} disabled={empty}>
            {strings.exportProgress}
          </button>
          <button type="button" ref={choose} onClick={() => file.current?.click()}>
            {strings.importProgress}
          </button>
          <input
            ref={file}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => void load(e)}
          />
          <button
            type="button"
            ref={ask}
            disabled={empty}
            onClick={() => {
              setMessage('')
              setAsking(true)
            }}
          >
            {strings.deleteProgress}
          </button>
        </div>
      )}
      <p className="note" role="status">
        {message}
      </p>
    </section>
  )
}
