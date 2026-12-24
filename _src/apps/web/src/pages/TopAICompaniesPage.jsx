
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, MapPin, ExternalLink, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { getFeaturedCompanies } from '@/data/companies.js';

function TopAICompaniesPage() {
  const topCompanies = getFeaturedCompanies();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Top AI Companies in Austin',
    description: 'Leading AI companies in Austin, Texas including Google, Oracle, Dell, and more',
    url: 'https://aitechaustin.com/top-ai-companies-austin/'
  };

  return (
    <>
      <Helmet>
        <title>Top AI Companies in Austin | Leading AI Innovators - AItechAustin.com</title>
        <meta name="description" content="Discover the top AI companies in Austin, Texas. Featuring Google AI, Oracle AI, Dell Technologies, Cloudflare, and other leading innovators in artificial intelligence." />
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
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Top Companies</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
                  Top AI companies in Austin
                </h1>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Meet the leading AI companies driving innovation in Austin. These organizations are at the forefront of machine learning, enterprise AI, and cutting-edge research.
                </p>
              </motion.div>
            </div>
          </section>

          <section className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="space-y-6">
                {topCompanies.map((company, index) => (
                  <motion.div
                    key={company.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-lg transition-all duration-200">
                      <CardHeader>
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <CardTitle className="text-2xl">{company.name}</CardTitle>
                              {company.hiringStatus && (
                                <Badge className="bg-green-500/10 text-green-700 border-green-500/20">Hiring</Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                              <div className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                <span>{company.location}</span>
                              </div>
                              <Badge variant="outline">{company.category}</Badge>
                            </div>
                            <CardDescription className="text-base leading-relaxed">
                              {company.description}
                            </CardDescription>
                          </div>
                          <div className="flex flex-col gap-2">
                            <Button asChild>
                              <Link to={`/company/${company.slug}`}>
                                View Profile
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </Link>
                            </Button>
                            <Button asChild variant="outline" size="sm">
                              <a href={company.website} target="_blank" rel="noopener noreferrer">
                                Website
                                <ExternalLink className="ml-2 h-3 w-3" />
                              </a>
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div>
                          <span className="text-sm font-medium mb-2 block">Key Services</span>
                          <div className="flex flex-wrap gap-2">
                            {company.services.slice(0, 4).map((service, idx) => (
                              <Badge key={idx} variant="secondary">{service}</Badge>
                            ))}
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
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4">Explore more companies</h2>
                <p className="text-muted-foreground mb-8">
                  Browse the full directory of 190+ AI companies or explore by category.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button asChild>
                    <Link to="/austin-ai-directory/">Full Directory</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/ai-companies-austin/">Browse Categories</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/ai-jobs-austin/">View AI Jobs</Link>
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

export default TopAICompaniesPage;
