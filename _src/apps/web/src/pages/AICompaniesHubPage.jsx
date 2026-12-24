
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, ArrowRight, Briefcase, TrendingUp, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { companies, getFeaturedCompanies } from '@/data/companies.js';

function AICompaniesHubPage() {
  const featuredCompanies = getFeaturedCompanies();

  const categories = [
    { name: 'Top AI Companies', path: '/top-ai-companies-austin/', count: '15+', icon: TrendingUp },
    { name: 'Full Directory', path: '/austin-ai-directory/', count: '190+', icon: Building2 },
    { name: 'AI Consulting', path: '/ai-consulting-companies-austin/', count: '23+', icon: Briefcase },
    { name: 'AI Software', path: '/ai-software-companies-austin/', count: '47+', icon: Building2 }
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'AI Companies in Austin',
    description: 'Comprehensive directory of 190+ AI companies in Austin, Texas',
    url: 'https://aitechaustin.com/ai-companies-austin/'
  };

  return (
    <>
      <Helmet>
        <title>AI Companies in Austin | 190+ Company Directory - AItechAustin.com</title>
        <meta name="description" content="Explore 190+ AI companies in Austin, Texas. From enterprise giants like Google and Oracle to innovative startups. Find AI consulting, software, and technology companies." />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="relative py-20 overflow-hidden">
            <div 
              className="absolute inset-0 z-0"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1552667537-2718f55095e9)',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/85" />
            </div>

            <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                  <Building2 className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Company Directory</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
                  AI companies in Austin
                </h1>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Discover 190+ companies building the future of artificial intelligence in Austin. From enterprise leaders to innovative startups, explore the ecosystem shaping AI in Texas.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <Button asChild size="lg">
                    <Link to="/austin-ai-directory/">
                      View Full Directory
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/ai-jobs-austin/">Browse AI Jobs</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>

          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl md:text-3xl font-semibold mb-8">Browse by category</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {categories.map((category, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Link to={category.path}>
                      <Card className="h-full hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
                        <CardHeader>
                          <div className="flex items-center justify-between mb-2">
                            <category.icon className="h-6 w-6 text-primary" />
                            <Badge variant="secondary">{category.count}</Badge>
                          </div>
                          <CardTitle className="text-lg">{category.name}</CardTitle>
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
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl md:text-3xl font-semibold">Featured companies</h2>
                <Button asChild variant="ghost">
                  <Link to="/top-ai-companies-austin/">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredCompanies.map((company, index) => (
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
                          <div className="flex items-center justify-between">
                            <Badge variant="outline">{company.category}</Badge>
                            <span className="text-sm text-primary font-medium">Learn more →</span>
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
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4">Explore more resources</h2>
                <p className="text-muted-foreground mb-8">
                  Dive deeper into Austin's AI ecosystem with job listings, salary guides, and industry insights.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button asChild variant="outline">
                    <Link to="/ai-jobs-austin/">AI Jobs in Austin</Link>
                  </Button>
                  <Button asChild variant="outline">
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

export default AICompaniesHubPage;
