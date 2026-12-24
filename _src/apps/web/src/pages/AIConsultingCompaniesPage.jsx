
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { getCompaniesByCategory } from '@/data/companies.js';

function AIConsultingCompaniesPage() {
  const consultingCompanies = getCompaniesByCategory('AI Consulting');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'AI Consulting Companies in Austin',
    description: 'AI consulting firms and services in Austin, Texas',
    url: 'https://aitechaustin.com/ai-consulting-companies-austin/'
  };

  return (
    <>
      <Helmet>
        <title>AI Consulting Companies in Austin | Expert AI Services - AItechAustin.com</title>
        <meta name="description" content="Find AI consulting companies in Austin, Texas. Expert firms providing AI strategy, implementation, and custom ML development services." />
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
                  <Briefcase className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">AI Consulting</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
                  AI consulting companies in Austin
                </h1>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Connect with expert AI consulting firms in Austin. These companies provide strategy, implementation, and custom development services to help businesses leverage artificial intelligence.
                </p>
              </motion.div>
            </div>
          </section>

          <section className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {consultingCompanies.map((company, index) => (
                  <motion.div
                    key={company.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Link to={`/company/${company.slug}`}>
                      <Card className="h-full hover:shadow-lg transition-all duration-200">
                        <CardHeader>
                          <div className="flex items-start justify-between mb-2">
                            <CardTitle className="text-xl">{company.name}</CardTitle>
                            {company.hiringStatus && (
                              <Badge className="bg-green-500/10 text-green-700 border-green-500/20">Hiring</Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                            <MapPin className="h-4 w-4" />
                            <span>{company.location}</span>
                          </div>
                          <CardDescription className="line-clamp-3 leading-relaxed">
                            {company.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div>
                              <span className="text-xs font-medium text-muted-foreground mb-2 block">Services</span>
                              <div className="flex flex-wrap gap-1">
                                {company.services.slice(0, 3).map((service, idx) => (
                                  <Badge key={idx} variant="secondary" className="text-xs">{service}</Badge>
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

              {consultingCompanies.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No consulting companies found in this category yet.</p>
                </div>
              )}
            </div>
          </section>

          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4">Explore more categories</h2>
                <p className="text-muted-foreground mb-8">
                  Browse other AI company categories or explore the full directory.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button asChild>
                    <Link to="/ai-software-companies-austin/">AI Software Companies</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/austin-ai-directory/">Full Directory</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/ai-jobs-austin/">AI Jobs</Link>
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

export default AIConsultingCompaniesPage;
