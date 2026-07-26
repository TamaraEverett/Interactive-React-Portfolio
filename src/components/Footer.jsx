export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <p className="footer__line">
        <a href="mailto:you@example.com"> add your email</a>
      </p>
      <div className="footer__links">
        <a href="https://github.com/TamaraEverett" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="https://linkedin.com/in/your-username" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
      <p className="footer__copy">© {year} Tamara Everett. Built with React.</p>
    </footer>
  )
}
