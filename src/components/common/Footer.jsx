import { ArrowUpRight } from "lucide-react";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <a className="wordmark" href="#home">
          <span>
            Sajon S<span className="wordmark-period">.</span>
          </span>
        </a>
        <p>Designed with intention. Built with React.</p>
        <a className="back-top" href="#home">
          Back to top <ArrowUpRight aria-hidden="true" size={14} />
        </a>
      </div>
    </footer>
  );
}
