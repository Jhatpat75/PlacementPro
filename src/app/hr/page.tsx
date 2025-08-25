import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function HRDashboard() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Card>
          <CardHeader>
            <CardTitle>HR Dashboard</CardTitle>
            <CardDescription>Welcome to the HR Dashboard.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>This is where HR personnel can manage job listings and candidates.</p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
