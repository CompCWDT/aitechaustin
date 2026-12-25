
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DollarSign, Briefcase, Building2, TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SourceNote from '@/components/SourceNote.jsx';
import { getJobBySlug } from '@/data/jobs.js';
import { getCompanyBySlug } from '@/data/companies.js';
import OpenJobs, { openJobsFor } from '@/components/OpenJobs.jsx';

function JobPage() {
  const { slug } = useParams();
  const job = getJobBySlug(slug);

  if (!job) {
    return <Navigate to="/ai-jobs-austin/" replace />;
  }

  const hiringCompanies = job.hiringCompanies
    .map(companySlug => getCompanyBySlug(companySlug))
    .filter(Boolean);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Occupation',
    name: job.title,
    description: job.careerPath,
    ...(job.blsMeanAnnual ? { estimatedSalary: [{
      '@type': 'MonetaryAmount',
      currency: 'USD',
      value: job.blsMeanAnnual,
      description: `BLS mean annual wage for ${job.blsOccupation}, Austin-Round Rock-San Marcos metro, May 2025`
    }] } : {}),
    occupationLocation: {
      '@type': 'City',
      name: 'Austin, TX',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Austin',
        addressRegion: 'TX',
        addressCountry: 'US'
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>{`${job.title} Jobs in Austin | Salary & Career Path - AItechAustin.com`}</title>
        <meta name="description" content={`${job.title} opportunities in Austin, Texas. Pay: ${job.salaryRange}. Current Austin openings, career paths, required skills and companies to look at.`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl"
              >
                <Link to="/ai-jobs-austin/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
                  ← Back to Jobs
                </Link>

                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
                  {job.title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="flex items-center gap-2 text-lg font-semibold text-primary">
                    <DollarSign className="h-5 w-5" />
                    <span>{job.salaryRange}</span>
                  </div>
                  {openJobsFor(job.slug).length > 0 && <Badge variant="secondary">{openJobsFor(job.slug).length} open in Austin now</Badge>}
                </div>
              </motion.div>
            </div>
          </section>

          <section className="py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl">
                <h2 className="text-2xl font-semibold mb-6">Required skills</h2>
                <div className="flex flex-wrap gap-3 mb-12">
                  {job.requiredSkills.map((skill, index) => (
                    <Badge key={index} variant="outline" className="text-sm px-4 py-2">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <h2 className="text-2xl font-semibold mb-6">Career path</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-12">
                  {job.careerPath}
                </p>
              </div>
            </div>
          </section>

          <section className="py-12" id="openings">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl">
                <h2 className="text-2xl font-semibold mb-6">Open {job.title} jobs in Austin</h2>
                <OpenJobs role={job.slug} />
              </div>
            </div>
          </section>

          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-semibold">Austin companies to look at</h2>
                  <Button asChild variant="ghost">
                    <Link to="/ai-companies-austin/">
                      View All Companies
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {hiringCompanies.map((company) => (
                    <Link key={company.slug} to={`/company/${company.slug}`}>
                      <Card className="hover:shadow-lg transition-all duration-200">
                        <CardHeader>
                          <div className="flex items-start justify-between mb-2">
                            <CardTitle className="text-lg">{company.name}</CardTitle>
                          </div>
                          <CardDescription className="line-clamp-2 text-sm">
                            {company.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <Badge variant="outline" className="text-xs">{company.category}</Badge>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl">
                <h2 className="text-2xl font-semibold mb-6">Explore more resources</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Link to="/ai-salary-austin/">
                    <Card className="hover:shadow-lg transition-all duration-200">
                      <CardHeader>
                        <DollarSign className="h-8 w-8 text-primary mb-2" />
                        <CardTitle className="text-lg">Salary Guide</CardTitle>
                        <CardDescription>Compare salaries across roles</CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                  <Link to="/ai-companies-austin/">
                    <Card className="hover:shadow-lg transition-all duration-200">
                      <CardHeader>
                        <Building2 className="h-8 w-8 text-primary mb-2" />
                        <CardTitle className="text-lg">Companies</CardTitle>
                        <CardDescription>Browse 150+ AI companies</CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                  <Link to="/ai-tech-austin-overview/">
                    <Card className="hover:shadow-lg transition-all duration-200">
                      <CardHeader>
                        <TrendingUp className="h-8 w-8 text-primary mb-2" />
                        <CardTitle className="text-lg">Ecosystem</CardTitle>
                        <CardDescription>Understand Austin's AI scene</CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        <SourceNote />
        <Footer />
      </div>
    </>
  );
}

export default JobPage;
