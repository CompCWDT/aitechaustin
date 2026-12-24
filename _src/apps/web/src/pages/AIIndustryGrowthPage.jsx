
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, Building2, Briefcase, DollarSign, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SourceNote from '@/components/SourceNote.jsx';

function AIIndustryGrowthPage() {
  const growthMetrics = [
    {
      metric: 'Tech Job Growth',
      value: '+36%',
      period: 'May 2018 to May 2025',
      description: 'Computer and math jobs in the Austin metro grew from 61,460 to 83,500 (BLS)'
    },
    {
      metric: 'Job Market',
      value: '83,500',
      period: 'May 2025',
      description: 'Computer and math jobs, 6.5% of Austin metro employment vs. 3.4% nationally (BLS)'
    },
    {
      metric: 'Data Scientist Pay',
      value: '$126.8k',
      period: 'May 2025 average',
      description: 'Up from $118,780 in May 2023 (BLS, Austin metro)'
    },
    {
      metric: 'Data Scientists',
      value: '3,730',
      period: 'May 2025',
      description: 'Up from 2,860 in May 2023 (BLS, Austin metro)'
    }
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'AI Industry Growth in Austin',
    description: 'Growth metrics and trends for Austin\'s AI industry',
    url: 'https://aitechaustin.com/ai-industry-growth-austin/'
  };

  return (
    <>
      <Helmet>
        <title>AI Industry Growth in Austin | Market Trends & Metrics - AItechAustin.com</title>
        <meta name="description" content="Austin AI and tech job growth from official BLS data: computer and math jobs, data scientist and software developer pay, and how the market has changed since 2018." />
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
                  <span className="text-sm font-medium">Industry Growth</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
                  AI industry growth in Austin
                </h1>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Track the rapid expansion of Austin's AI ecosystem through key metrics, market trends, and growth indicators across companies, jobs, and talent development.
                </p>
              </motion.div>
            </div>
          </section>

          <section className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl md:text-3xl font-semibold mb-12 text-center">Key growth metrics</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                {growthMetrics.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="h-full">
                      <CardHeader>
                        <div className="text-4xl font-bold text-primary mb-2">{item.value}</div>
                        <CardTitle className="text-xl mb-1">{item.metric}</CardTitle>
                        <div className="text-sm text-muted-foreground mb-3">{item.period}</div>
                        <CardDescription className="leading-relaxed">
                          {item.description}
                        </CardDescription>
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
                <h2 className="text-2xl md:text-3xl font-semibold mb-8">Growth drivers</h2>

                <div className="space-y-8">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                        <Building2 className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold">Company expansion</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Major tech companies continue to expand their Austin operations, with Google, Oracle, and Dell all increasing their AI teams. New companies are establishing headquarters or major offices in the city, attracted by talent availability and business climate.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">150+</div>
                        <div className="text-xs text-muted-foreground">AI companies in our directory</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">31,960</div>
                        <div className="text-xs text-muted-foreground">Software developer jobs (BLS)</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">+36%</div>
                        <div className="text-xs text-muted-foreground">Computer &amp; math jobs since 2018</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                        <Briefcase className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold">Job market expansion</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Demand spans all experience levels from entry-level engineers to senior research scientists. The market shows particular strength in machine learning engineering, data science, and NLP roles.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">83,500</div>
                        <div className="text-xs text-muted-foreground">Computer &amp; math jobs (BLS)</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">6.5%</div>
                        <div className="text-xs text-muted-foreground">Share of local jobs (U.S.: 3.4%)</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">3,730</div>
                        <div className="text-xs text-muted-foreground">Data scientist jobs (BLS)</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                        <DollarSign className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold">Compensation trends</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Average pay for data scientists in the Austin metro rose from $118,780 (May 2023) to $124,780 (May 2024) and $126,830 (May 2025), and software developers averaged $143,630 in May 2025 (BLS).
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">$143.6k</div>
                        <div className="text-xs text-muted-foreground">Software developer avg. (BLS)</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">$126.8k</div>
                        <div className="text-xs text-muted-foreground">Data scientist avg. (BLS)</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">$144.4k</div>
                        <div className="text-xs text-muted-foreground">Research scientist avg. (BLS)</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                        <Users className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold">Talent development</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      The number of data scientists in the Austin metro grew from 2,860 in May 2023 to 3,730 in May 2025 (BLS). Talent comes from UT Austin and other Texas universities and from professionals relocating from other tech hubs.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">2,860</div>
                        <div className="text-xs text-muted-foreground">Data scientists, May 2023 (BLS)</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">+30%</div>
                        <div className="text-xs text-muted-foreground">Data scientist jobs, 2023–2025</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">UT Austin</div>
                        <div className="text-xs text-muted-foreground">Major local talent source</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4">Explore the ecosystem</h2>
                <p className="text-muted-foreground mb-8">
                  Discover companies, job opportunities, and learn more about Austin's AI landscape.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button asChild size="lg">
                    <Link to="/ai-companies-austin/">Browse Companies</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/ai-jobs-austin/">View Jobs</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/ai-tech-austin-overview/">Ecosystem Overview</Link>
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

export default AIIndustryGrowthPage;
