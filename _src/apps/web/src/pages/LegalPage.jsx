import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const UPDATED = 'December 24, 2026';

const CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    path: '/privacy/',
    description: 'How AItechAustin.com handles visitor information: no accounts, no forms, no ads and no analytics trackers.',
    sections: [
      ['What we collect', 'AItechAustin.com is an information site. There are no accounts, sign-up forms, comments or ads, and we do not run analytics or advertising trackers.'],
      ['Server logs', 'Like any website, our web host keeps standard server logs (such as IP address, browser type, the page requested and the time) to run and secure the site. We do not use them to identify visitors.'],
      ['Fonts', 'Pages load the DM Sans font from Google Fonts, so your browser connects to Google to download it. Google’s privacy policy applies to that request.'],
      ['Cookies', 'We do not set cookies.'],
      ['Links to other sites', 'Company profiles link to company websites and careers pages. Those sites have their own privacy policies.'],
      ['Changes', 'If this policy changes, we’ll update this page and the date below.'],
    ],
  },
  terms: {
    title: 'Terms of Use',
    path: '/terms/',
    description: 'Terms of use for AItechAustin.com, an independent guide to AI companies and careers in Austin, Texas.',
    sections: [
      ['Independent guide', 'AItechAustin.com is an independent directory and guide. Listing a company does not mean it endorses or works with us, and we are not affiliated with the companies listed. Company names are trademarks of their owners.'],
      ['Information only', 'Company descriptions, job profiles and pay figures are for general information. Companies change, so check details with the company before making decisions. Pay figures come from the U.S. Bureau of Labor Statistics where noted and are averages, not offers.'],
      ['No job placement', 'We do not post jobs, take applications or act as a recruiter. To apply, use the company’s own careers page.'],
      ['Corrections', 'Spotted something out of date? Company details are reviewed regularly, and outdated entries are updated or removed.'],
      ['No warranty', 'The site is provided as is, without warranties of any kind, and we are not liable for decisions made based on it.'],
    ],
  },
};

function LegalPage({ kind }) {
  const page = CONTENT[kind];
  return (
    <>
      <Helmet>
        <title>{`${page.title} - AItechAustin.com`}</title>
        <meta name="description" content={page.description} />
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <section className="py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-bold mb-2">{page.title}</h1>
                <p className="text-sm text-muted-foreground mb-10">Last updated {UPDATED}</p>
                {page.sections.map(([h, p]) => (
                  <div key={h} className="mb-8">
                    <h2 className="text-xl font-semibold mb-2">{h}</h2>
                    <p className="text-muted-foreground leading-relaxed">{p}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default LegalPage;
