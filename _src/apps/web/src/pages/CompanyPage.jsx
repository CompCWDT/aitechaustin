
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, ExternalLink, Briefcase, Building2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { getCompanyBySlug } from '@/data/companies.js';
import { getJobsByCompany } from '@/data/jobs.js';

function CompanyPage() {
  const { slug } = useParams();
  const company = getCompanyBySlug(slug);
  const relatedJobs = company ? getJobsByCompany(slug) : [];

  if (!company) {
    return <Navigate to="/ai-companies-austin/" replace />;
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    description: company.description,
    url: company.website,
    address: {
      '@type': 'PostalAddress',
      addressLocality: company.location.split(',')[0],
      addressRegion: 'TX',
      addressCountry: 'US'
    }
  };

  return (
    <>
      <Helmet>
        <title>{`${company.name} - AI Company Profile | AItechAustin.com`}</title>
        <meta name="description" content={company.description} />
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
                <Link to="/ai-companies-austin/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
                  ← Back to Companies
                </Link>

                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
                  <div className="flex-1">
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4" style={{ letterSpacing: '-0.02em' }}>
                      {company.name}
                    </h1>
                    
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <Badge variant="outline" className="text-sm">{company.category}</Badge>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{company.location}</span>
                      </div>
                      {company.hiringStatus && (
                        <Badge className="bg-green-500/10 text-green-700 border-green-500/20">Currently Hiring</Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Button asChild>
                      <a href={company.website} target="_blank" rel="noopener noreferrer">
                        Visit Website
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                    {company.hiringStatus && (
                      <Button asChild variant="outline">
                        <Link to="/ai-jobs-austin/">View Open Roles</Link>
                      </Button>
                    )}
                  </div>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed">
                  {company.description}
                </p>
              </motion.div>
            </div>
          </section>

          <section className="py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl">
                <h2 className="text-2xl font-semibold mb-6">Services & Products</h2>
                <div className="flex flex-wrap gap-3">
                  {company.services.map((service, index) => (
                    <Badge key={index} variant="secondary" className="text-sm px-4 py-2">
                      {service}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {relatedJobs.length > 0 && (
            <section className="py-12 bg-muted/30">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-semibold">Related job opportunities</h2>
                    <Button asChild variant="ghost">
                      <Link to="/ai-jobs-austin/">
                        View All Jobs
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {relatedJobs.map((job) => (
                      <Link key={job.slug} to={`/jobs/${job.slug}`}>
                        <Card className="hover:shadow-lg transition-all duration-200">
                          <CardHeader>
                            <CardTitle className="text-lg">{job.title}</CardTitle>
                            <CardDescription className="text-sm">{job.salaryRange}</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="flex flex-wrap gap-2">
                              {job.requiredSkills.slice(0, 3).map((skill, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">{skill}</Badge>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          <section className="py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl">
                <h2 className="text-2xl font-semibold mb-6">Explore the ecosystem</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Link to="/ai-companies-austin/">
                    <Card className="hover:shadow-lg transition-all duration-200">
                      <CardHeader>
                        <Building2 className="h-8 w-8 text-primary mb-2" />
                        <CardTitle className="text-lg">More Companies</CardTitle>
                        <CardDescription>Browse 190+ AI companies</CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                  <Link to="/ai-jobs-austin/">
                    <Card className="hover:shadow-lg transition-all duration-200">
                      <CardHeader>
                        <Briefcase className="h-8 w-8 text-primary mb-2" />
                        <CardTitle className="text-lg">AI Jobs</CardTitle>
                        <CardDescription>Explore career opportunities</CardDescription>
                      </CardHeader>
                    </Card>
                  </Link>
                  <Link to="/ai-tech-austin-overview/">
                    <Card className="hover:shadow-lg transition-all duration-200">
                      <CardHeader>
                        <Building2 className="h-8 w-8 text-primary mb-2" />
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

        <Footer />
      </div>
    </>
  );
}

export default CompanyPage;
