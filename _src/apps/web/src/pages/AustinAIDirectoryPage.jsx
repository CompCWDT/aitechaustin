
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, MapPin, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { companies } from '@/data/companies.js';

function AustinAIDirectoryPage() {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredCompanies = companies.filter(company =>
    company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Austin AI Company Directory',
    description: 'Complete directory of AI companies in Austin, Texas',
    url: 'https://aitechaustin.com/austin-ai-directory/'
  };

  return (
    <>
      <Helmet>
        <title>Austin AI Directory | Complete Company Listings - AItechAustin.com</title>
        <meta name="description" content="Browse the complete directory of AI companies in Austin, Texas. Search and filter 190+ companies by category, location, and services." />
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
                  <Building2 className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Full Directory</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
                  Austin AI company directory
                </h1>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Search and explore the complete directory of AI companies in Austin. Filter by category, location, or services to find the right company for you.
                </p>

                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search companies by name, category, or services..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-12 text-base"
                  />
                </div>
              </motion.div>
            </div>
          </section>

          <section className="py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredCompanies.length} {filteredCompanies.length === 1 ? 'company' : 'companies'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCompanies.map((company, index) => (
                  <motion.div
                    key={company.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (index % 9) * 0.05 }}
                  >
                    <Link to={`/company/${company.slug}`}>
                      <Card className="h-full hover:shadow-lg transition-all duration-200">
                        <CardHeader>
                          <div className="flex items-start justify-between mb-2">
                            <CardTitle className="text-lg">{company.name}</CardTitle>
                            {company.hiringStatus && (
                              <Badge className="bg-green-500/10 text-green-700 border-green-500/20 text-xs">Hiring</Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                            <MapPin className="h-3 w-3" />
                            <span className="text-xs">{company.location}</span>
                          </div>
                          <CardDescription className="line-clamp-3 text-sm leading-relaxed">
                            {company.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <Badge variant="outline" className="text-xs">{company.category}</Badge>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {filteredCompanies.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">No companies found matching your search.</p>
                  <Button onClick={() => setSearchTerm('')} variant="outline">Clear Search</Button>
                </div>
              )}
            </div>
          </section>

          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4">Looking for AI jobs?</h2>
                <p className="text-muted-foreground mb-8">
                  Explore career opportunities at these companies and discover salary insights for AI roles in Austin.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button asChild>
                    <Link to="/ai-jobs-austin/">Browse AI Jobs</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/ai-salary-austin/">Salary Guide</Link>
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

export default AustinAIDirectoryPage;
