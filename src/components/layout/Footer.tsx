interface FooterProps {
  studentName: string
  studentNim: string
}

export default function Footer({ studentName, studentNim }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p>Activity Tracker — Component-Based UI Development with React</p>
        <p>
          {studentName} · NIM {studentNim}
        </p>
      </div>
    </footer>
  )
}
