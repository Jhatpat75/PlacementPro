import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CandidateDashboard() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Candidate Dashboard</CardTitle>
            <CardDescription>Welcome to your Dashboard.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Here you can view job listings and manage your applications.</p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
