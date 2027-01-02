// The "Try it" toggle shown in each question card header.
function TryItButton({ open, onClick }) {
  return (
    <button
      type="button"
      data-print-hide
      onClick={onClick}
      className={`shrink-0 rounded-lg px-3 py-1 text-sm font-semibold transition ${
        open
          ? 'bg-(--accent) text-white hover:opacity-90'
          : 'border border-(--accent-line) bg-white text-(--accent) hover:bg-(--accent-soft)'
      }`}
    >
      {open ? 'Close editor' : 'Try it ▸'}
    </button>
  )
}

export default TryItButton
