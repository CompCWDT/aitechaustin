
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, Building2, Briefcase, DollarSign, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function AIIndustryGrowthPage() {
  const growthMetrics = [
    {
      metric: 'Company Growth',
      value: '47.2%',
      period: 'Year-over-year',
      description: 'New AI companies and expansions of existing operations in Austin'
    },
    {
      metric: 'Job Market',
      value: '2,847',
      period: 'Current openings',
      description: 'Active AI positions across machine learning, data science, and engineering'
    },
    {
      metric: 'Salary Growth',
      value: '18.3%',
      period: 'Annual increase',
      description: 'Average salary growth for AI roles outpacing general tech sector'
    },
    {
      metric: 'Talent Pool',
      value: '12.4k',
      period: 'Professionals',
      description: 'AI specialists working in Austin, up from 8,200 two years ago'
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
        <meta name="description" content="Explore AI industry growth metrics in Austin, Texas. Track company expansion, job market trends, salary growth, and talent pool development." />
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
                        <div className="text-2xl font-bold text-primary mb-1">190+</div>
                        <div className="text-xs text-muted-foreground">Total AI companies</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">23</div>
                        <div className="text-xs text-muted-foreground">New in past year</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">47.2%</div>
                        <div className="text-xs text-muted-foreground">Growth rate</div>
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
                      AI job openings have increased significantly, with demand spanning all experience levels from entry-level engineers to senior research scientists. The market shows particular strength in machine learning engineering, data science, and NLP roles.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">2,847</div>
                        <div className="text-xs text-muted-foreground">Open positions</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">52%</div>
                        <div className="text-xs text-muted-foreground">YoY increase</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">83%</div>
                        <div className="text-xs text-muted-foreground">Hiring actively</div>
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
                      AI salaries in Austin have grown 18.3% annually, outpacing general tech sector growth. While base salaries remain competitive with other major hubs, the lower cost of living provides higher purchasing power for professionals.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">$142k</div>
                        <div className="text-xs text-muted-foreground">Average salary</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">18.3%</div>
                        <div className="text-xs text-muted-foreground">Annual growth</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">$214k</div>
                        <div className="text-xs text-muted-foreground">Senior roles</div>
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
                      The AI talent pool has grown from 8,200 to 12,400 professionals over two years. This growth comes from both UT Austin graduates and professionals relocating from other tech hubs, attracted by career opportunities and quality of life.
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">12.4k</div>
                        <div className="text-xs text-muted-foreground">AI professionals</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">51%</div>
                        <div className="text-xs text-muted-foreground">Growth since 2024</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border">
                        <div className="text-2xl font-bold text-primary mb-1">1,200+</div>
                        <div className="text-xs text-muted-foreground">UT graduates/year</div>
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

        <Footer />
      </div>
    </>
  );
}

export default AIIndustryGrowthPage;
