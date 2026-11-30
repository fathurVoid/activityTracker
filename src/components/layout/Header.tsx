interface HeaderProps {
  studentName: string
  studentNim: string
}

export default function Header({ studentName, studentNim }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="brand">
          <span className="brand__mark" aria-hidden="true">
            ✓
          </span>
          <div>
            <h1 className="brand__title">Activity Tracker</h1>
            <p className="brand__subtitle">
              Track what needs doing and celebrate what is done.
            </p>
          </div>
        </div>

        <div className="identity" aria-label="Student identity">
          <span className="identity__label">Prepared by</span>
          <strong className="identity__name">{studentName}</strong>
          <span className="identity__nim">NIM {studentNim}</span>
        </div>
      </div>
    </header>
  )
}
