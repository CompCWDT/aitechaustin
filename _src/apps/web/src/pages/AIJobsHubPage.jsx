
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, DollarSign, ArrowRight, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SourceNote from '@/components/SourceNote.jsx';
import { getFeaturedJobs } from '@/data/jobs.js';
import OpenJobs, { openJobsFor } from '@/components/OpenJobs.jsx';

function AIJobsHubPage() {
  const featuredJobs = getFeaturedJobs();

  const resources = [
    {
      icon: DollarSign,
      title: 'Salary Guide',
      description: 'Explore salary ranges and compensation data for AI roles in Austin.',
      link: '/ai-salary-austin/',
      badge: 'Official BLS pay data'
    }
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'AI Jobs in Austin',
    description: 'AI job opportunities in Austin, Texas',
    url: 'https://aitechaustin.com/ai-jobs-austin/'
  };

  return (
    <>
      <Helmet>
        <title>AI Jobs in Austin | Machine Learning & Data Science Careers - AItechAustin.com</title>
        <meta name="description" content="Discover AI job opportunities in Austin, Texas. Explore roles in machine learning, data science, NLP, and AI engineering with competitive salaries." />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="py-20 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                  <Briefcase className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">AI Careers</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
                  AI jobs in Austin
                </h1>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Explore career opportunities in Austin's thriving AI ecosystem. From machine learning engineers to data scientists, discover roles at leading companies with competitive compensation.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <Button asChild size="lg">
                    <Link to="/ai-salary-austin/">
                      View Salary Guide
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/ai-companies-austin/">Browse Companies</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>

          <section className="py-16" id="openings">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl md:text-3xl font-semibold mb-2">Open AI jobs in Austin</h2>
              <p className="text-muted-foreground mb-6">Current openings at Austin AI companies, refreshed weekly from their own job boards.</p>
              <OpenJobs />
            </div>
          </section>

          <section className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl md:text-3xl font-semibold mb-8">AI roles: pay, skills and career paths</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featuredJobs.map((job, index) => (
                  <motion.div
                    key={job.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Link to={`/jobs/${job.slug}`}>
                      <Card className="h-full hover:shadow-lg transition-all duration-200">
                        <CardHeader>
                          <div className="flex items-start justify-between mb-2">
                            <CardTitle className="text-xl">{job.title}</CardTitle>
                            {openJobsFor(job.slug).length > 0 && <Badge variant="secondary">{openJobsFor(job.slug).length} open now</Badge>}
                          </div>
                          <div className="flex items-center gap-2 text-sm font-medium text-primary mb-3">
                            <DollarSign className="h-4 w-4" />
                            <span>{job.salaryRange}</span>
                          </div>
                          <CardDescription className="line-clamp-2 leading-relaxed">
                            {job.careerPath.split('.')[0]}.
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div>
                              <span className="text-xs font-medium text-muted-foreground mb-2 block">Key Skills</span>
                              <div className="flex flex-wrap gap-1">
                                {job.requiredSkills.slice(0, 4).map((skill, idx) => (
                                  <Badge key={idx} variant="outline" className="text-xs">{skill}</Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl md:text-3xl font-semibold mb-8">Career resources</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {resources.map((resource, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Link to={resource.link}>
                      <Card className="h-full hover:shadow-lg transition-all duration-200">
                        <CardHeader>
                          <div className="flex items-center justify-between mb-2">
                            <resource.icon className="h-8 w-8 text-primary" />
                            <Badge variant="secondary">{resource.badge}</Badge>
                          </div>
                          <CardTitle className="text-xl mb-2">{resource.title}</CardTitle>
                          <CardDescription className="text-base leading-relaxed">
                            {resource.description}
                          </CardDescription>
                        </CardHeader>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
                    Why build your AI career in Austin?
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    Austin offers a unique combination of competitive salaries, lower cost of living compared to Silicon Valley, and a thriving tech community. The city's AI ecosystem is growing rapidly with opportunities across all experience levels.
                  </p>
                  <ul className="space-y-4 mb-8">
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <div>
                        <div className="font-medium mb-1">Competitive compensation</div>
                        <div className="text-sm text-muted-foreground">Software developers average $143,630 a year in the Austin metro (BLS, May 2025)</div>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <div>
                        <div className="font-medium mb-1">Growing opportunities</div>
                        <div className="text-sm text-muted-foreground">83,500 computer and math jobs in the Austin metro (BLS, May 2025)</div>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <div>
                        <div className="font-medium mb-1">Quality of life</div>
                        <div className="text-sm text-muted-foreground">Lower cost of living, vibrant culture, and no state income tax</div>
                      </div>
                    </li>
                  </ul>
                  <Button asChild size="lg">
                    <Link to="/ai-tech-austin-overview/">
                      Explore the Ecosystem
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-2 gap-3 sm:gap-4 [&>*]:min-w-0"
                >
                  <Card className="p-4 sm:p-6">
                    <TrendingUp className="h-8 w-8 text-primary mb-3" />
                    <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">+36%</div>
                    <div className="text-sm text-muted-foreground">Austin computer &amp; math jobs, 2018–2025 (BLS)</div>
                  </Card>
                  <Card className="p-4 sm:p-6">
                    <Briefcase className="h-8 w-8 text-primary mb-3" />
                    <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">83,500</div>
                    <div className="text-sm text-muted-foreground">Computer &amp; math jobs, Austin metro (BLS)</div>
                  </Card>
                  <Card className="p-4 sm:p-6">
                    <DollarSign className="h-8 w-8 text-primary mb-3" />
                    <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">$143.6k</div>
                    <div className="text-sm text-muted-foreground">Software developer avg. pay, Austin (BLS)</div>
                  </Card>
                  <Card className="p-4 sm:p-6">
                    <TrendingUp className="h-8 w-8 text-primary mb-3" />
                    <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">150+</div>
                    <div className="text-sm text-muted-foreground">AI companies in our directory</div>
                  </Card>
                </motion.div>
              </div>
            </div>
          </section>

          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4">Explore Austin AI companies</h2>
                <p className="text-muted-foreground mb-8">
                  Discover the companies building Austin's AI ecosystem and their open positions.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button asChild>
                    <Link to="/ai-companies-austin/">Browse Companies</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/top-ai-companies-austin/">Top Companies</Link>
                  </Button>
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

export default AIJobsHubPage;
