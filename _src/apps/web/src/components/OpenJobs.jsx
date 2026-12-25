import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import data from '@/data/openJobs.json';
import { jobs as roles } from '@/data/jobs.js';

// Real openings pulled weekly from companies' own job boards (Greenhouse, Lever, Ashby) by _tools/fetch_jobs.py.
export const openJobsFor = (role) => data.jobs.filter(j => !role || j.role === role);
export const jobsUpdated = data.updated;

const fmt = (d) => d ? new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';

const OpenJobs = ({ role = null, limit = 40 }) => {
  const [pick, setPick] = useState(role);
  const list = openJobsFor(pick);
  const shown = list.slice(0, limit);
  return (
    <div>
      {!role && data.jobs.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          <Button size="sm" variant={pick === null ? 'default' : 'outline'} onClick={() => setPick(null)}>All ({data.jobs.length})</Button>
          {roles.map(r => {
            const n = openJobsFor(r.slug).length;
            return n ? <Button key={r.slug} size="sm" variant={pick === r.slug ? 'default' : 'outline'} onClick={() => setPick(r.slug)}>{r.title} ({n})</Button> : null;
          })}
        </div>
      )}
      {shown.length === 0 ? (
        <p className="text-muted-foreground leading-relaxed">
          We refresh openings every week from Austin AI companies' own job boards. None are listed for this role right now. Browse the <Link className="text-primary underline" to="/austin-ai-directory/">company directory</Link> and check their careers pages.
        </p>
      ) : (
        <ul className="divide-y rounded-lg border bg-card">
          {shown.map(j => (
            <li key={j.url} className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <a href={j.url} target="_blank" rel="noopener nofollow" className="font-semibold hover:text-primary">{j.title}</a>
                <div className="text-sm text-muted-foreground">
                  <Link to={`/company/${j.slug}`} className="hover:underline">{j.company}</Link> · {j.location}{j.posted ? ` · ${fmt(j.posted)}` : ''}
                </div>
              </div>
              <Button asChild size="sm" variant="outline" className="shrink-0">
                <a href={j.url} target="_blank" rel="noopener nofollow">Apply on their site <ExternalLink className="ml-1 h-3 w-3" /></a>
              </Button>
            </li>
          ))}
        </ul>
      )}
      {list.length > shown.length && <p className="text-sm text-muted-foreground mt-3">Showing {shown.length} of {list.length}.</p>}
      <p className="text-xs text-muted-foreground mt-4">
        {data.updated ? `Updated ${fmt(data.updated)} from ${data.boards} company job boards. ` : ''}Openings come straight from each company's public job board and link to the company's own posting. We don't take applications, and listings can close before our next weekly update.
      </p>
    </div>
  );
};

export default OpenJobs;
