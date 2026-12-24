
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, DollarSign, GraduationCap, Building2, Users, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SourceNote from '@/components/SourceNote.jsx';

function WhyAustinAIHubPage() {
  const advantages = [
    {
      icon: DollarSign,
      title: 'Competitive costs',
      description: 'Lower cost of living compared to Silicon Valley and no state income tax, allowing higher quality of life on competitive salaries.'
    },
    {
      icon: GraduationCap,
      title: 'Strong talent pipeline',
      description: 'University of Texas at Austin produces top-tier AI talent, while the city attracts professionals from across the country.'
    },
    {
      icon: Building2,
      title: 'Major company presence',
      description: 'Google, Oracle, Dell, and 150+ AI companies provide diverse opportunities and ecosystem stability.'
    },
    {
      icon: Users,
      title: 'Vibrant community',
      description: 'Active tech meetups, AI conferences, and collaborative culture foster innovation and networking.'
    },
    {
      icon: TrendingUp,
      title: 'Rapid growth',
      description: 'Computer and math jobs in the Austin metro grew about 36% from 2018 to 2025, according to the Bureau of Labor Statistics.'
    },
    {
      icon: MapPin,
      title: 'Quality of life',
      description: 'Live music capital, outdoor recreation, diverse food scene, and year-round sunshine create an attractive lifestyle.'
    }
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Why Austin is an AI Hub',
    description: 'Discover why Austin, Texas has become a major AI hub',
    url: 'https://aitechaustin.com/why-austin-ai-hub/'
  };

  return (
    <>
      <Helmet>
        <title>Why Austin is an AI Hub | Tech Ecosystem Advantages - AItechAustin.com</title>
        <meta name="description" content="Discover why Austin has become a major AI hub. Explore the advantages of building an AI career or company in Austin, Texas." />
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
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Why Austin</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
                  Why Austin is becoming an AI powerhouse
                </h1>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Austin has emerged as one of the fastest-growing AI hubs in the United States, combining technical talent, business advantages, and quality of life to attract companies and professionals.
                </p>
              </motion.div>
            </div>
          </section>

          <section className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl md:text-3xl font-semibold mb-12 text-center">Key advantages</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {advantages.map((advantage, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="h-full">
                      <CardHeader>
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 mb-4">
                          <advantage.icon className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="text-xl mb-2">{advantage.title}</CardTitle>
                        <CardDescription className="leading-relaxed">
                          {advantage.description}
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
                <h2 className="text-2xl md:text-3xl font-semibold mb-8">By the numbers</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  <Card className="p-6">
                    <div className="text-4xl font-bold text-primary mb-2">+36%</div>
                    <div className="text-sm text-muted-foreground mb-4">Austin computer &amp; math jobs, 2018–2025 (BLS)</div>
                    <p className="text-sm leading-relaxed">
                      From 61,460 computer and math jobs in May 2018 to 83,500 in May 2025 (BLS).
                    </p>
                  </Card>

                  <Card className="p-6">
                    <div className="text-4xl font-bold text-primary mb-2">$143.6k</div>
                    <div className="text-sm text-muted-foreground mb-4">Software developer avg. pay, Austin (BLS)</div>
                    <p className="text-sm leading-relaxed">
                      Software developers in the Austin metro averaged $143,630 a year in May 2025 (BLS).
                    </p>
                  </Card>

                  <Card className="p-6">
                    <div className="text-4xl font-bold text-primary mb-2">150+</div>
                    <div className="text-sm text-muted-foreground mb-4">AI companies in Austin</div>
                    <p className="text-sm leading-relaxed">
                      From Fortune 500 enterprises to early-stage startups, diverse opportunities across all AI disciplines.
                    </p>
                  </Card>

                  <Card className="p-6">
                    <div className="text-4xl font-bold text-primary mb-2">31,960</div>
                    <div className="text-sm text-muted-foreground mb-4">Software developer jobs, Austin metro (BLS)</div>
                    <p className="text-sm leading-relaxed">
                      Includes 31,960 software developers and 3,730 data scientists in the Austin metro (BLS, May 2025).
                    </p>
                  </Card>
                </div>

                <div className="prose prose-slate max-w-none">
                  <h3 className="text-xl font-semibold mb-4">What makes Austin different</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Unlike traditional tech hubs, Austin offers a unique combination of factors that benefit both companies and professionals:
                  </p>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <span><strong className="text-foreground">Business environment:</strong> No state income tax, lower operating costs, and supportive local government policies</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <span><strong className="text-foreground">Talent access:</strong> UT Austin's strong CS program plus professionals relocating from coastal cities</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <span><strong className="text-foreground">Lifestyle balance:</strong> Outdoor activities, live music, food scene, and year-round sunshine</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <span><strong className="text-foreground">Central location:</strong> Easy access to both coasts, major airport, and growing international connections</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4">Ready to join Austin's AI ecosystem?</h2>
                <p className="text-muted-foreground mb-8">
                  Explore companies, job opportunities, and learn more about the growing AI scene in Austin.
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

export default WhyAustinAIHubPage;
