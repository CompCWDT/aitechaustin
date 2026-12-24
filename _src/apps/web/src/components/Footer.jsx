
import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Linkedin, Twitter, Github } from 'lucide-react';

function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'AI Companies': [
      { name: 'Company Directory', path: '/ai-companies-austin/' },
      { name: 'Top AI Companies', path: '/top-ai-companies-austin/' },
      { name: 'AI Consulting', path: '/ai-consulting-companies-austin/' },
      { name: 'AI Software', path: '/ai-software-companies-austin/' }
    ],
    'AI Jobs': [
      { name: 'Job Listings', path: '/ai-jobs-austin/' },
      { name: 'Salary Guide', path: '/ai-salary-austin/' }
    ],
    'Ecosystem': [
      { name: 'Overview', path: '/ai-tech-austin-overview/' },
      { name: 'Why Austin', path: '/why-austin-ai-hub/' },
      { name: 'Industry Growth', path: '/ai-industry-growth-austin/' }
    ]
  };

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                AItech<span className="text-primary">Austin</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md mb-6">
              Your comprehensive guide to Austin's thriving AI ecosystem. Discover companies, explore career opportunities, and connect with the community shaping the future of artificial intelligence in Texas.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted hover:bg-accent transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted hover:bg-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted hover:bg-accent transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <span className="text-sm font-semibold tracking-wide uppercase mb-4 block">
                {category}
              </span>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} AItechAustin.com. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
