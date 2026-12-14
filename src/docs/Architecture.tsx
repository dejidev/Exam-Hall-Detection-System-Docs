const lanes = [
  { pace: 'Ten times a second', stops: [{ name: 'Live video', text: 'Draws the latest known boxes on top' }, { name: 'Dashboard', text: 'What the invigilator sees' }], tone: 'bg-blush' },
  {
    pace: 'Every two seconds',
    stops: [
      { name: 'Detection worker', text: 'YOLO12, ByteTrack and MediaPipe' },
      { name: 'Alert rules', text: 'Decide what is confirmed' },
      { name: 'Evidence folder', text: 'Image, clip and log entry' },
    ],
    tone: 'bg-ink text-white',
  },
]

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="mx-auto size-6 shrink-0 rotate-90 md:rotate-0">
      <path d="M2 12h19m-7-7 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  )
}

export function Architecture() {
  return (
    <figure className="my-8">
      <div className="bg-pink p-5">
        <p className="text-lg font-bold">Camera thread</p>
        <p>One per camera. Keeps only the newest frame, plus recent history for clips.</p>
      </div>
      {lanes.map(({ pace, stops, tone }) => (
        <div key={pace} className="mt-5">
          <p className="mb-2 font-bold">{pace}</p>
          <ol className="flex flex-col gap-2 md:flex-row md:items-center">
            {stops.map(({ name, text }, index) => (
              <li key={name} className="contents">
                {index > 0 && <Arrow />}
                <div className={`flex-1 self-stretch p-4 ${tone}`}>
                  <p className="font-bold">{name}</p>
                  <p className="text-[0.9375rem]">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}
      <figcaption className="mt-4 text-soft">Video and detection both read from the camera thread, and neither waits for the other.</figcaption>
    </figure>
  )
}
