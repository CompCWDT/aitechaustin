
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Network, Building2, Briefcase, TrendingUp, Users, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SourceNote from '@/components/SourceNote.jsx';

function EcosystemOverviewPage() {
  const stats = [
    { icon: Building2, label: 'AI Companies', value: '150+', description: 'Listed in our directory' },
    { icon: Briefcase, label: 'Computer & Math Jobs', value: '83,500', description: 'Austin metro, May 2025 (BLS)' },
    { icon: TrendingUp, label: 'Job Growth', value: '+36%', description: 'Computer & math jobs, 2018–2025 (BLS)' },
    { icon: Users, label: 'Data Scientists', value: '3,730', description: 'Austin metro, May 2025 (BLS)' }
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Austin AI Tech Ecosystem Overview',
    description: 'Comprehensive overview of Austin\'s AI technology ecosystem',
    url: 'https://aitechaustin.com/ai-tech-austin-overview/'
  };

  return (
    <>
      <Helmet>
        <title>Austin AI Tech Ecosystem Overview | Industry Insights - AItechAustin.com</title>
        <meta name="description" content="Comprehensive overview of Austin's AI ecosystem. Explore growth metrics, key players, and why Austin is becoming a major AI hub in the United States." />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="relative py-20 overflow-hidden">
            <div 
              className="absolute inset-0 z-0"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1677442136019-21780ecad995)',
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
                  <Network className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Ecosystem Overview</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
                  Austin's AI tech ecosystem
                </h1>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Austin has emerged as a major AI hub in the United States, combining technical talent, business-friendly policies, and quality of life to attract leading companies and innovative startups.
                </p>
              </motion.div>
            </div>
          </section>

          <section className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl md:text-3xl font-semibold mb-12 text-center">Ecosystem at a glance</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="text-center h-full">
                      <CardHeader>
                        <div className="flex justify-center mb-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                            <stat.icon className="h-6 w-6 text-primary" />
                          </div>
                        </div>
                        <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                        <CardTitle className="text-lg mb-2">{stat.label}</CardTitle>
                        <CardDescription>{stat.description}</CardDescription>
                      </CardHeader>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-20 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-semibold mb-8">Key ecosystem components</h2>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Enterprise AI leaders</h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Major technology companies including Google, Oracle, Dell Technologies, and Cloudflare have established significant AI operations in Austin. These companies contribute to the ecosystem through research, talent development, and collaboration with local universities.
                    </p>
                    <Button asChild variant="outline">
                      <Link to="/top-ai-companies-austin/">View Top Companies</Link>
                    </Button>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4">Growing startup scene</h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Austin's AI startup ecosystem spans computer vision, natural language processing, edge AI, and enterprise solutions. The city's lower operating costs and access to talent make it attractive for early-stage companies.
                    </p>
                    <Button asChild variant="outline">
                      <Link to="/austin-ai-directory/">Browse Directory</Link>
                    </Button>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4">Talent pipeline</h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      The University of Texas at Austin produces strong AI talent through its computer science and engineering programs. Combined with professionals relocating from other tech hubs, the Austin metro had 31,960 software developers and 3,730 data scientists in May 2025 (BLS).
                    </p>
                    <Button asChild variant="outline">
                      <Link to="/ai-jobs-austin/">Explore Careers</Link>
                    </Button>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4">Investment climate</h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Austin's venture capital scene has grown significantly, with local and national firms investing in AI startups. The city's business-friendly environment and no state income tax make it attractive for both companies and investors.
                    </p>
                    <Button asChild variant="outline">
                      <Link to="/ai-industry-growth-austin/">Growth Metrics</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-semibold mb-8">Industry focus areas</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Enterprise AI</CardTitle>
                      <CardDescription className="leading-relaxed">
                        Cloud platforms, autonomous systems, and AI infrastructure serving enterprise customers globally.
                      </CardDescription>
                    </CardHeader>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Computer Vision</CardTitle>
                      <CardDescription className="leading-relaxed">
                        Image recognition, video analysis, and visual AI applications for mobility, security, and retail.
                      </CardDescription>
                    </CardHeader>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Natural Language Processing</CardTitle>
                      <CardDescription className="leading-relaxed">
                        Language models, translation services, and conversational AI for communication and content.
                      </CardDescription>
                    </CardHeader>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Edge AI & IoT</CardTitle>
                      <CardDescription className="leading-relaxed">
                        Real-time AI processing at the edge for industrial, smart city, and connected device applications.
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4">Explore the ecosystem</h2>
                <p className="text-muted-foreground mb-8">
                  Dive deeper into Austin's AI landscape through companies, jobs, and growth insights.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button asChild>
                    <Link to="/ai-companies-austin/">Browse Companies</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/ai-jobs-austin/">View Jobs</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/why-austin-ai-hub/">Why Austin</Link>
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

export default EcosystemOverviewPage;
