"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Briefcase, Users, Send } from 'lucide-react';
import { jobs } from '@/lib/data';
import type { Job, Candidate } from '@/lib/types';
import { candidates } from '@/lib/data';

export default function AdminDashboard() {
  const [selectedJobs, setSelectedJobs] = useState<string[]>([]);
  const [selectedCandidates, setSelectedCandidates] = useState<string[]>([]);

  const handleJobSelect = (jobId: string) => {
    setSelectedJobs(prev => 
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  };

  const handleCandidateSelect = (candidateId: string) => {
    setSelectedCandidates(prev =>
      prev.includes(candidateId) ? prev.filter(id => id !== candidateId) : [...prev, candidateId]
    );
  };

  const handleBroadcast = () => {
    // Logic to handle the broadcast
    console.log("Broadcasting jobs:", selectedJobs, "to candidates:", selectedCandidates);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Broadcast</CardTitle>
        <CardDescription>Select jobs and candidates below to send a broadcast.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Jobs Selection */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Briefcase className="h-5 w-5" />
              Select Jobs ({selectedJobs.length})
            </h3>
            <div className="space-y-2">
              {jobs.slice(0, 4).map((job: Job) => (
                <div key={job.id} className="flex items-start gap-3 rounded-md border p-3">
                  <Checkbox
                    id={`job-${job.id}`}
                    checked={selectedJobs.includes(job.id)}
                    onCheckedChange={() => handleJobSelect(job.id)}
                    className="mt-1"
                  />
                  <div className="grid gap-0.5">
                    <label htmlFor={`job-${job.id}`} className="font-medium">
                      {job.title}
                    </label>
                    <p className="text-sm text-muted-foreground">{job.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Candidates Selection */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Users className="h-5 w-5" />
              Select Candidates ({selectedCandidates.length})
            </h3>
            <div className="space-y-2">
              {candidates.slice(0, 4).map((candidate: Candidate) => (
                <div key={candidate.id} className="flex items-start gap-3 rounded-md border p-3">
                  <Checkbox
                    id={`candidate-${candidate.id}`}
                    checked={selectedCandidates.includes(candidate.id)}
                    onCheckedChange={() => handleCandidateSelect(candidate.id)}
                     className="mt-1"
                  />
                  <div className="grid gap-0.5">
                    <label htmlFor={`candidate-${candidate.id}`} className="font-medium">
                      {candidate.name}
                    </label>
                    <p className="text-sm text-muted-foreground">{candidate.skills.slice(0, 2).join(', ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Button 
          onClick={handleBroadcast} 
          disabled={selectedJobs.length === 0 || selectedCandidates.length === 0}
        >
          <Send className="mr-2 h-4 w-4" />
          Broadcast Now ({selectedJobs.length} Jobs to {selectedCandidates.length} Candidates)
        </Button>
      </CardContent>
    </Card>
  );
}
