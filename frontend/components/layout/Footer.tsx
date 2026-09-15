import Link from "next/link";
export default function Footer() {
  return (
    <footer className="studio-footer">
      <div className="wrap">
        <p>
          © {new Date().getFullYear()} Deepak Kushwaha
          <span>Built with intent. Always evolving.</span>
        </p>
        <nav aria-label="Footer navigation">
          <Link href="/blog">Writing</Link>
          <a
            href="https://www.linkedin.com/in/deepak8896484842/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/deepakkushwaha7"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
          <a href="/Deepak_Kushwaha_Resume_2026.docx" download>
            Resume ↓
          </a>
        </nav>
      </div>
    </footer>
  );
}
