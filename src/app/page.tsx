"use client";

import { useState, useMemo, useCallback } from 'react';
import { Bar, BarChart as RechartsBarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, LabelList } from 'recharts';
import { Briefcase, Users, Send, LayoutDashboard, Search, ChevronDown, ChevronUp, X as XIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { jobs as initialJobs, candidates as initialCandidates } from '@/lib/data';
import type { Job, Candidate, Application } from '@/lib/types';
import { 
  SidebarProvider, 
  Sidebar, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton,
  SidebarHeader,
  SidebarInset,
  SidebarTrigger
} from '@/components/ui/sidebar';

type View = 'dashboard' | 'jobs' | 'candidates' | 'broadcast';

export default function Home() {
  const { toast } = useToast();
  const [activeView, setActiveView] = useState<View>('dashboard');
  
  const [jobs] = useState<Job[]>(initialJobs);
  const [candidates] = useState<Candidate[]>(initialCandidates);
  const [applications, setApplications] = useState<Application[]>([]);

  const [selectedJobIds, setSelectedJobIds] = useState<Set<string>>(new Set());
  const [selectedCandidateIds, setSelectedCandidateIds] = useState<Set<string>>(new Set());

  const [jobSearch, setJobSearch] = useState('');
  const [candidateSearch, setCandidateSearch] = useState('');
  const [skillFilter, setSkillFilter] = useState('');

  const toggleJobSelection = useCallback((jobId: string) => {
    setSelectedJobIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(jobId)) {
        newSet.delete(jobId);
      } else {
        newSet.add(jobId);
      }
      return newSet;
    });
  }, []);

  const toggleCandidateSelection = useCallback((candidateId: string) => {
    setSelectedCandidateIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(candidateId)) {
        newSet.delete(candidateId);
      } else {
        newSet.add(candidateId);
      }
      return newSet;
    });
  }, []);
  
  const handleBroadcast = () => {
    if (selectedJobIds.size === 0 || selectedCandidateIds.size === 0) {
      toast({
        title: "Selection Required",
        description: "Please select at least one job and one candidate to broadcast.",
        variant: "destructive",
      });
      return;
    }

    const newApplications: Application[] = [];
    selectedJobIds.forEach(jobId => {
      selectedCandidateIds.forEach(candidateId => {
        const existingApplication = applications.find(app => app.jobId === jobId && app.candidateId === candidateId);
        if (!existingApplication) {
          newApplications.push({
            id: `${jobId}-${candidateId}-${Date.now()}`,
            jobId,
            candidateId,
            status: 'Broadcasted',
          });
        }
      });
    });

    setApplications(prev => [...prev, ...newApplications]);
    setSelectedJobIds(new Set());
    setSelectedCandidateIds(new Set());
    toast({
      title: "Broadcast Successful",
      description: `Sent ${selectedJobIds.size} job opening(s) to ${selectedCandidateIds.size} candidate(s).`,
    });
  };

  const handleApply = (jobId: string, candidateId: string) => {
    setApplications(prev => prev.map(app => 
      app.jobId === jobId && app.candidateId === candidateId ? { ...app, status: 'Applied' } : app
    ));
    toast({
      title: "Application Submitted",
      description: "Your application has been successfully submitted.",
    });
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter(job =>
      job.title.toLowerCase().includes(jobSearch.toLowerCase()) ||
      job.company.toLowerCase().includes(jobSearch.toLowerCase())
    );
  }, [jobs, jobSearch]);

  const allSkills = useMemo(() => {
    const skills = new Set<string>();
    candidates.forEach(c => c.skills.forEach(s => skills.add(s)));
    return Array.from(skills);
  }, [candidates]);

  const filteredCandidates = useMemo(() => {
    return candidates.filter(candidate =>
      (candidate.name.toLowerCase().includes(candidateSearch.toLowerCase()) ||
       candidate.email.toLowerCase().includes(candidateSearch.toLowerCase())) &&
      (skillFilter === '' || candidate.skills.includes(skillFilter))
    );
  }, [candidates, candidateSearch, skillFilter]);

  const analyticsData = useMemo(() => {
    const jobStats: { [key: string]: { jobTitle: string, broadcasts: number; applications: number } } = {};

    applications.forEach(app => {
      const job = jobs.find(j => j.id === app.jobId);
      if (!job) return;

      if (!jobStats[app.jobId]) {
        jobStats[app.jobId] = { jobTitle: job.title, broadcasts: 0, applications: 0 };
      }
      jobStats[app.jobId].broadcasts += 1;
      if (app.status === 'Applied') {
        jobStats[app.jobId].applications += 1;
      }
    });
    
    // Ensure all jobs are represented, even with 0 stats
    jobs.forEach(job => {
        if(!jobStats[job.id]) {
            jobStats[job.id] = { jobTitle: job.title, broadcasts: 0, applications: 0 };
        }
    });

    return Object.values(jobStats);
  }, [applications, jobs]);

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView analyticsData={analyticsData} />;
      case 'jobs':
        return <JobsView jobs={filteredJobs} selectedJobIds={selectedJobIds} onToggleSelection={toggleJobSelection} onSearch={setJobSearch} />;
      case 'candidates':
        return <CandidatesView candidates={filteredCandidates} selectedCandidateIds={selectedCandidateIds} onToggleSelection={toggleCandidateSelection} onSearch={setCandidateSearch} onFilterBySkill={setSkillFilter} allSkills={allSkills} skillFilter={skillFilter} applications={applications} onApply={handleApply} />;
      case 'broadcast':
        return <BroadcastView jobs={jobs} candidates={candidates} selectedJobIds={selectedJobIds} onToggleJobSelection={toggleJobSelection} selectedCandidateIds={selectedCandidateIds} onToggleCandidateSelection={toggleCandidateSelection} onBroadcast={handleBroadcast} />;
      default:
        return null;
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar>
          <SidebarHeader>
             <div className="flex items-center gap-2 p-2">
                <div className="bg-primary p-2 rounded-lg">
                  <Briefcase className="text-primary-foreground" />
                </div>
                <h1 className="text-xl font-semibold">PlacementPro</h1>
             </div>
          </SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setActiveView('dashboard')} isActive={activeView === 'dashboard'}>
                <LayoutDashboard />
                Dashboard
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setActiveView('jobs')} isActive={activeView === 'jobs'}>
                <Briefcase />
                Job Openings
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setActiveView('candidates')} isActive={activeView === 'candidates'}>
                <Users />
                Candidates
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setActiveView('broadcast')} isActive={activeView === 'broadcast'}>
                <Send />
                Broadcast
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </Sidebar>
        <SidebarInset>
            <header className="flex items-center justify-between p-4 border-b md:justify-end">
                <SidebarTrigger className="md:hidden"/>
                <div className="flex items-center gap-4">
                    <Button variant="outline">Help</Button>
                    <Button>Settings</Button>
                </div>
            </header>
            <main className="p-4 sm:p-6 lg:p-8">
              {renderView()}
            </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

// --- VIEWS ---

const DashboardView = ({ analyticsData }: { analyticsData: any[] }) => (
  <Card>
    <CardHeader>
      <CardTitle>Analytics Dashboard</CardTitle>
      <CardDescription>Comparison of jobs broadcast vs. applications received.</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart data={analyticsData}>
            <XAxis dataKey="jobTitle" stroke="hsl(var(--foreground))" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="hsl(var(--foreground))" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                borderColor: 'hsl(var(--border))',
              }}
            />
            <Legend />
            <Bar dataKey="broadcasts" fill="hsl(var(--chart-1))" name="Broadcasts" radius={[4, 4, 0, 0]}>
                <LabelList dataKey="broadcasts" position="top" style={{ fill: 'hsl(var(--foreground))', fontSize: 12 }} />
            </Bar>
            <Bar dataKey="applications" fill="hsl(var(--chart-2))" name="Applications" radius={[4, 4, 0, 0]}>
                <LabelList dataKey="applications" position="top" style={{ fill: 'hsl(var(--foreground))', fontSize: 12 }} />
            </Bar>
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
      <Separator className="my-6" />
      <h3 className="text-lg font-semibold mb-4">Detailed Matrix</h3>
      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Job Title</TableHead>
              <TableHead>Broadcasts</TableHead>
              <TableHead>Applications</TableHead>
              <TableHead>Conversion Rate</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {analyticsData.map((job) => (
              <TableRow key={job.jobTitle}>
                <TableCell className="font-medium">{job.jobTitle}</TableCell>
                <TableCell>{job.broadcasts}</TableCell>
                <TableCell>{job.applications}</TableCell>
                <TableCell>
                  {job.broadcasts > 0 ? `${((job.applications / job.broadcasts) * 100).toFixed(1)}%` : 'N/A'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </CardContent>
  </Card>
);

const JobsView = ({ jobs, selectedJobIds, onToggleSelection, onSearch }: { jobs: Job[], selectedJobIds: Set<string>, onToggleSelection: (id: string) => void, onSearch: (term: string) => void }) => (
  <Card>
    <CardHeader>
      <CardTitle>Job Openings</CardTitle>
      <CardDescription>Browse and filter all available job positions.</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="flex items-center mb-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search by title or company..." className="pl-10" onChange={e => onSearch(e.target.value)} />
        </div>
      </div>
      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]"></TableHead>
              <TableHead>Job Title</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Sector</TableHead>
              <TableHead>Salary</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {jobs.map(job => (
              <TableRow key={job.id}>
                <TableCell>
                  <Checkbox checked={selectedJobIds.has(job.id)} onCheckedChange={() => onToggleSelection(job.id)} />
                </TableCell>
                <TableCell className="font-medium">{job.title}</TableCell>
                <TableCell>{job.company}</TableCell>
                <TableCell>{job.location}</TableCell>
                <TableCell><Badge variant="secondary">{job.sector}</Badge></TableCell>
                <TableCell>{job.salary}</TableCell>
                <TableCell>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="sm">View Details</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-3xl">
                      <DialogHeader>
                        <DialogTitle className="text-2xl">{job.title}</DialogTitle>
                        <CardDescription>{job.company} - {job.location}</CardDescription>
                      </DialogHeader>
                      <div className="py-4 space-y-6">
                        <div>
                          <h3 className="font-semibold mb-2">Job Description</h3>
                          <p className="text-muted-foreground">{job.description}</p>
                        </div>
                        <Separator />
                        <div>
                          <h3 className="font-semibold mb-2">Key Requirements</h3>
                          <ul className="list-disc list-inside text-muted-foreground space-y-1">
                            {job.requirements.map((req, i) => <li key={i}>{req}</li>)}
                          </ul>
                        </div>
                         <Separator />
                        <div>
                          <h3 className="font-semibold mb-2">Skills</h3>
                          <div className="flex flex-wrap gap-2">
                            {job.skills.map(skill => <Badge key={skill}>{skill}</Badge>)}
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </CardContent>
  </Card>
);

const CandidatesView = ({ candidates, selectedCandidateIds, onToggleSelection, onSearch, onFilterBySkill, allSkills, skillFilter, applications, onApply }: { candidates: Candidate[], selectedCandidateIds: Set<string>, onToggleSelection: (id: string) => void, onSearch: (term: string) => void, onFilterBySkill: (skill: string) => void, allSkills: string[], skillFilter: string, applications: Application[], onApply: (jobId: string, candidateId: string) => void }) => (
  <Card>
    <CardHeader>
      <CardTitle>Candidates</CardTitle>
      <CardDescription>Manage and view potential candidate profiles.</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="flex items-center mb-4 gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search by name or email..." className="pl-10" onChange={e => onSearch(e.target.value)} />
        </div>
        <div className="relative">
          <select onChange={e => onFilterBySkill(e.target.value)} value={skillFilter} className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 appearance-none pr-8">
            <option value="">All Skills</option>
            {allSkills.map(skill => <option key={skill} value={skill}>{skill}</option>)}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-50" />
        </div>
      </div>
      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]"></TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Top Skills</TableHead>
              <TableHead>Openings</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {candidates.map(candidate => {
                const openings = applications.filter(app => app.candidateId === candidate.id && app.status === 'Broadcasted');
                return (
                  <TableRow key={candidate.id}>
                    <TableCell>
                      <Checkbox checked={selectedCandidateIds.has(candidate.id)} onCheckedChange={() => onToggleSelection(candidate.id)} />
                    </TableCell>
                    <TableCell className="font-medium">{candidate.name}</TableCell>
                    <TableCell>{candidate.email}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {candidate.skills.slice(0, 3).map(skill => <Badge key={skill} variant="outline">{skill}</Badge>)}
                      </div>
                    </TableCell>
                    <TableCell>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="link" size="sm" disabled={openings.length === 0}>
                                    <Badge variant={openings.length > 0 ? "default" : "secondary"}>{openings.length} new</Badge>
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Job Openings for {candidate.name}</DialogTitle>
                                </DialogHeader>
                                <div className="py-4 space-y-4 max-h-[60vh] overflow-y-auto">
                                    {openings.length > 0 ? (
                                        initialJobs.filter(job => openings.some(o => o.jobId === job.id)).map(job => (
                                            <Card key={job.id}>
                                                <CardHeader>
                                                    <CardTitle>{job.title}</CardTitle>
                                                    <CardDescription>{job.company} - {job.location}</CardDescription>
                                                </CardHeader>
                                                <CardContent>
                                                     <p className="text-sm text-muted-foreground mb-4">{job.description.substring(0, 100)}...</p>
                                                     <div className="flex flex-wrap gap-2">
                                                        {job.skills.map(skill => <Badge key={skill}>{skill}</Badge>)}
                                                      </div>
                                                </CardContent>
                                                <DialogFooter className="p-4">
                                                    <Button onClick={() => onApply(job.id, candidate.id)}>Apply Now</Button>
                                                </DialogFooter>
                                            </Card>
                                        ))
                                    ) : <p>No openings broadcasted.</p>}
                                </div>
                            </DialogContent>
                        </Dialog>
                    </TableCell>
                  </TableRow>
                )
            })}
          </TableBody>
        </Table>
      </div>
    </CardContent>
  </Card>
);

const BroadcastView = ({ jobs, candidates, selectedJobIds, onToggleJobSelection, selectedCandidateIds, onToggleCandidateSelection, onBroadcast }: { jobs: Job[], candidates: Candidate[], selectedJobIds: Set<string>, onToggleJobSelection: (id: string) => void, selectedCandidateIds: Set<string>, onToggleCandidateSelection: (id: string) => void, onBroadcast: () => void }) => {
  const [openSection, setOpenSection] = useState<'jobs' | 'candidates'>('jobs');
  
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Broadcast Center</CardTitle>
            <CardDescription>Select jobs and candidates to send out opportunities.</CardDescription>
          </div>
          <Button onClick={onBroadcast} size="lg">
            <Send className="mr-2 h-5 w-5" /> Broadcast Now
          </Button>
        </div>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-6">
        <Collapsible open={openSection === 'jobs'} onOpenChange={isOpen => isOpen && setOpenSection('jobs')}>
          <Card>
            <CardHeader>
              <CollapsibleTrigger className="flex justify-between items-center w-full">
                <CardTitle>Select Jobs ({selectedJobIds.size})</CardTitle>
                {openSection === 'jobs' ? <ChevronUp /> : <ChevronDown />}
              </CollapsibleTrigger>
            </CardHeader>
            <CollapsibleContent>
              <CardContent className="max-h-[50vh] overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50px]"></TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Company</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {jobs.map(job => (
                      <TableRow key={job.id} onClick={() => onToggleJobSelection(job.id)} className="cursor-pointer">
                        <TableCell><Checkbox checked={selectedJobIds.has(job.id)} /></TableCell>
                        <TableCell className="font-medium">{job.title}</TableCell>
                        <TableCell>{job.company}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        <Collapsible open={openSection === 'candidates'} onOpenChange={isOpen => isOpen && setOpenSection('candidates')}>
          <Card>
            <CardHeader>
              <CollapsibleTrigger className="flex justify-between items-center w-full">
                <CardTitle>Select Candidates ({selectedCandidateIds.size})</CardTitle>
                {openSection === 'candidates' ? <ChevronUp /> : <ChevronDown />}
              </CollapsibleTrigger>
            </CardHeader>
            <CollapsibleContent>
              <CardContent className="max-h-[50vh] overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50px]"></TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {candidates.map(candidate => (
                      <TableRow key={candidate.id} onClick={() => onToggleCandidateSelection(candidate.id)} className="cursor-pointer">
                        <TableCell><Checkbox checked={selectedCandidateIds.has(candidate.id)} /></TableCell>
                        <TableCell className="font-medium">{candidate.name}</TableCell>
                        <TableCell>{candidate.email}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>
      </CardContent>
    </Card>
  );
};
