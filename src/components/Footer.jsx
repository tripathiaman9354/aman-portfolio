import '../styles/Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <p>
        Designed & built by{' '}
        <a href="#home">Aman Kumar Tripathi</a>
        {' · '}
        {new Date().getFullYear()}
      </p>
    </footer>
  )
}

export default Footer
