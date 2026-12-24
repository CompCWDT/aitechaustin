
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { jobs } from '@/data/jobs.js';

function AISalaryPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'AI Salary Guide - Austin',
    description: 'Comprehensive salary guide for AI roles in Austin, Texas',
    url: 'https://aitechaustin.com/ai-salary-austin/'
  };

  return (
    <>
      <Helmet>
        <title>AI Salary Guide Austin | ML Engineer & Data Scientist Salaries - AItechAustin.com</title>
        <meta name="description" content="Explore AI salary ranges in Austin, Texas. Comprehensive compensation data for machine learning engineers, data scientists, NLP engineers, and AI product managers." />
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
                className="max-w-3xl"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                  <DollarSign className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Salary Guide</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
                  AI salary guide for Austin
                </h1>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Comprehensive salary data for AI roles in Austin, Texas. Understand market rates, compensation trends, and what you can expect across different AI positions.
                </p>
              </motion.div>
            </div>
          </section>

          <section className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl md:text-3xl font-semibold mb-8">Salary ranges by role</h2>

              <div className="space-y-6">
                {jobs.map((job, index) => (
                  <motion.div
                    key={job.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-lg transition-all duration-200">
                      <CardHeader>
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                          <div className="flex-1">
                            <CardTitle className="text-2xl mb-2">{job.title}</CardTitle>
                            <div className="flex items-center gap-2 text-lg font-semibold text-primary mb-3">
                              <DollarSign className="h-5 w-5" />
                              <span>{job.salaryRange}</span>
                            </div>
                            <CardDescription className="text-base leading-relaxed">
                              Based on market data from {job.hiringCompanies.length} companies currently hiring for this role in Austin.
                            </CardDescription>
                          </div>
                          <Button asChild>
                            <Link to={`/jobs/${job.slug}`}>View Details</Link>
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <span className="text-sm font-medium text-muted-foreground mb-2 block">Required Skills</span>
                            <div className="flex flex-wrap gap-2">
                              {job.requiredSkills.slice(0, 4).map((skill, idx) => (
                                <span key={idx} className="text-sm px-3 py-1 rounded-full bg-muted">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-muted-foreground mb-2 block">Hiring Companies</span>
                            <p className="text-sm text-muted-foreground">
                              {job.hiringCompanies.length} companies including top AI firms in Austin
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-semibold mb-8">Market insights</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                  <Card className="p-6">
                    <DollarSign className="h-8 w-8 text-primary mb-3" />
                    <div className="text-3xl font-bold text-primary mb-2">$142k</div>
                    <div className="text-sm text-muted-foreground">Average AI salary</div>
                  </Card>
                  <Card className="p-6">
                    <TrendingUp className="h-8 w-8 text-primary mb-3" />
                    <div className="text-3xl font-bold text-primary mb-2">18.3%</div>
                    <div className="text-sm text-muted-foreground">YoY salary growth</div>
                  </Card>
                  <Card className="p-6">
                    <Briefcase className="h-8 w-8 text-primary mb-3" />
                    <div className="text-3xl font-bold text-primary mb-2">2,847</div>
                    <div className="text-sm text-muted-foreground">Open positions</div>
                  </Card>
                </div>

                <div className="prose prose-slate max-w-none">
                  <h3 className="text-xl font-semibold mb-4">Factors affecting AI salaries in Austin</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <span><strong className="text-foreground">Experience level:</strong> Senior roles command 40-60% higher salaries than entry-level positions</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <span><strong className="text-foreground">Company size:</strong> Enterprise companies typically offer higher base salaries, while startups may offer more equity</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <span><strong className="text-foreground">Specialization:</strong> NLP and computer vision specialists often earn 10-15% more than generalist ML engineers</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <span><strong className="text-foreground">Total compensation:</strong> Base salary plus equity, bonuses, and benefits can increase total comp by 20-40%</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4">Ready to explore opportunities?</h2>
                <p className="text-muted-foreground mb-8">
                  Browse AI jobs at top companies in Austin or learn more about the ecosystem.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button asChild size="lg">
                    <Link to="/ai-jobs-austin/">Browse AI Jobs</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/ai-companies-austin/">View Companies</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/ai-tech-austin-overview/">Ecosystem Overview</Link>
                  </Button>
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

export default AISalaryPage;
