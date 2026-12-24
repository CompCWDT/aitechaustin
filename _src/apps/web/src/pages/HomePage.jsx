
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, Briefcase, Network, ArrowRight, TrendingUp, Users, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SourceNote from '@/components/SourceNote.jsx';

function HomePage() {
  const hubs = [
    {
      icon: Building2,
      title: 'AI Companies',
      description: 'Explore 150+ AI companies building the future in Austin, from enterprise giants to innovative startups.',
      link: '/ai-companies-austin/',
      stats: '150+ Companies',
      color: 'text-primary'
    },
    {
      icon: Briefcase,
      title: 'AI Jobs',
      description: 'Discover career opportunities across machine learning, data science, and AI engineering roles.',
      link: '/ai-jobs-austin/',
      stats: '5 Job Profiles',
      color: 'text-secondary'
    },
    {
      icon: Network,
      title: 'Ecosystem',
      description: 'Understand Austin\'s AI landscape, growth metrics, and why the city is becoming a major AI hub.',
      link: '/ai-tech-austin-overview/',
      stats: '83,500 tech jobs',
      color: 'text-accent'
    }
  ];

  const stats = [
    { label: 'AI Companies Listed', value: '150+', icon: Building2 },
    { label: 'Computer & Math Jobs (BLS)', value: '83,500', icon: Briefcase },
    { label: 'Software Developer Avg. Pay (BLS)', value: '$143.6k', icon: TrendingUp },
    { label: 'Data Scientist Avg. Pay (BLS)', value: '$126.8k', icon: Users }
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AItechAustin.com',
    description: 'Comprehensive guide to Austin\'s AI ecosystem, companies, jobs, and industry insights',
    url: 'https://aitechaustin.com',
    logo: 'https://aitechaustin.com/logo.png',
    sameAs: [
      'https://twitter.com/aitechaustin',
      'https://linkedin.com/company/aitechaustin'
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Austin',
      addressRegion: 'TX',
      addressCountry: 'US'
    }
  };

  return (
    <>
      <Helmet>
        <title>AItechAustin.com - Austin's AI Ecosystem Guide | Companies, Jobs & Insights</title>
        <meta name="description" content="Discover Austin's thriving AI ecosystem. Explore 150+ AI companies, 5 AI job profiles, salary guides, and industry growth insights. Your complete guide to AI in Austin, Texas." />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col overflow-x-clip">
        <Header />

        <main className="flex-1">
          <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
            <div 
              className="absolute inset-0 z-0"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1678995635432-d9e89c7a8fc5)',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/85" />
            </div>

            <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl mx-auto text-center"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Austin, Texas</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
                  Your guide to Austin's <span className="text-primary">AI ecosystem</span>
                </h1>
                
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
                  Discover companies building the future, explore career opportunities, and connect with the community shaping artificial intelligence in Texas.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button asChild size="lg" className="w-full sm:w-auto">
                    <Link to="/ai-companies-austin/">
                      Explore Companies
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                    <Link to="/ai-jobs-austin/">Browse Jobs</Link>
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto mt-16"
              >
                {stats.map((stat, index) => (
                  <div key={index} className="bg-card/50 backdrop-blur-sm rounded-xl p-4 md:p-6 border">
                    <stat.icon className="h-6 w-6 text-primary mb-2" />
                    <div className="text-2xl md:text-3xl font-bold mb-1">{stat.value}</div>
                    <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>
          </section>

          <section className="py-20 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
                  Explore Austin's AI hubs
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Navigate the ecosystem through our comprehensive guides to companies, careers, and industry insights.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {hubs.map((hub, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="h-full hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
                      <CardHeader>
                        <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 mb-4 ${hub.color}`}>
                          <hub.icon className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-xl mb-2">{hub.title}</CardTitle>
                        <CardDescription className="text-base leading-relaxed">
                          {hub.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="mt-auto">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-muted-foreground">{hub.stats}</span>
                          <Button asChild variant="ghost" size="sm">
                            <Link to={hub.link}>
                              Explore
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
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
                    Why Austin is becoming an AI powerhouse
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    Computer and math jobs in the Austin metro grew from 61,460 in May 2018 to 83,500 in May 2025 (BLS), attracting major tech companies and innovative startups. The city offers a unique combination of technical talent, business-friendly environment, and quality of life.
                  </p>
                  <ul className="space-y-4 mb-8">
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <div>
                        <div className="font-medium mb-1">Growing tech talent pool</div>
                        <div className="text-sm text-muted-foreground">83,500 computer and math jobs: 6.5% of local employment vs. 3.4% nationally (BLS, May 2025)</div>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <div>
                        <div className="font-medium mb-1">Major company presence</div>
                        <div className="text-sm text-muted-foreground">Google, Oracle, Dell, and 150+ AI companies call Austin home</div>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <div>
                        <div className="font-medium mb-1">Competitive salaries</div>
                        <div className="text-sm text-muted-foreground">Software developers average $143,630 a year in the Austin metro (BLS, May 2025)</div>
                      </div>
                    </li>
                  </ul>
                  <Button asChild size="lg">
                    <Link to="/why-austin-ai-hub/">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-2 gap-4"
                >
                  <Card className="p-4 sm:p-6 min-w-0">
                    <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">+36%</div>
                    <div className="text-sm text-muted-foreground">Austin computer &amp; math jobs, 2018–2025 (BLS)</div>
                  </Card>
                  <Card className="p-4 sm:p-6 min-w-0">
                    <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">150+</div>
                    <div className="text-sm text-muted-foreground">AI companies</div>
                  </Card>
                  <Card className="p-4 sm:p-6 min-w-0">
                    <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">$143.6k</div>
                    <div className="text-sm text-muted-foreground">Software developer avg. pay, Austin (BLS)</div>
                  </Card>
                  <Card className="p-4 sm:p-6 min-w-0">
                    <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">83,500</div>
                    <div className="text-sm text-muted-foreground">Computer &amp; math jobs, Austin metro (BLS)</div>
                  </Card>
                </motion.div>
              </div>
            </div>
          </section>

          <section className="py-20 bg-primary text-primary-foreground">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-3xl mx-auto"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
                  Ready to explore Austin's AI scene?
                </h2>
                <p className="text-lg text-primary-foreground/90 leading-relaxed mb-8">
                  Whether you're looking for your next career move, researching companies, or understanding the ecosystem, we've got you covered.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button asChild size="lg" variant="secondary">
                    <Link to="/ai-companies-austin/">Browse Companies</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                    <Link to="/ai-jobs-austin/">View Jobs</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        <SourceNote />
        <Footer />
      </div>
    </>
  );
}

export default HomePage;
