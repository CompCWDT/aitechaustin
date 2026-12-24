import React from 'react';

// Official sources for every job and pay figure on the site. Keep in sync with data/facts.js.
function SourceNote() {
  return (
    <section className="py-8 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-xs text-muted-foreground leading-relaxed">
          <p className="font-medium mb-1">Sources</p>
          <p>
            Job counts and average (mean) annual pay: U.S. Bureau of Labor Statistics, Occupational Employment and Wage Statistics,
            Austin-Round Rock-San Marcos metro area,{' '}
            <a className="underline" href="https://www.bls.gov/regions/southwest/news-release/2026/occupationalemploymentandwages_austin_20260813.htm" target="_blank" rel="noopener noreferrer">May 2025</a>,{' '}
            <a className="underline" href="https://www.bls.gov/regions/southwest/news-release/occupationalemploymentandwages_austin.htm" target="_blank" rel="noopener noreferrer">May 2024</a>,{' '}
            <a className="underline" href="https://www.bls.gov/regions/southwest/news-release/2024/occupationalemploymentandwages_austin_20240927.htm" target="_blank" rel="noopener noreferrer">May 2023</a> and{' '}
            <a className="underline" href="https://www.bls.gov/regions/southwest/news-release/2019/occupationalemploymentandwages_austin_20190620.htm" target="_blank" rel="noopener noreferrer">May 2018</a>.
            BLS doesn't track "AI" jobs separately, so we use the closest official occupations (software developers, data scientists,
            computer and information research scientists). Company counts come from our own directory.
          </p>
        </div>
      </div>
    </section>
  );
}

export default SourceNote;
