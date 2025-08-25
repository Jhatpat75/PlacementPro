"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

type Role = 'Candidate' | 'Admin' | 'HR';

export default function LoginPage() {
  const [activeRole, setActiveRole] = useState<Role>('Candidate');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { toast } = useToast();
  const router = useRouter();

  const handleLogin = () => {
    if (!email || !password) {
      toast({
        title: 'Error',
        description: 'Please enter your email and password.',
        variant: 'destructive',
      });
      return;
    }
    
    toast({
      title: 'Login Successful',
      description: `Welcome back, ${email}!`,
    });

    switch (activeRole) {
      case 'Admin':
        router.push('/admin');
        break;
      case 'HR':
        router.push('/hr');
        break;
      case 'Candidate':
        router.push('/candidate');
        break;
      default:
        break;
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md bg-card text-card-foreground">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex items-center justify-center gap-2">
             <Building className="h-8 w-8 text-primary" />
             <h1 className="text-3xl font-bold">PlacementPro</h1>
          </div>
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <CardDescription>Select your role to login to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <div className="flex rounded-md bg-secondary p-1">
              {(['Candidate', 'Admin', 'HR'] as Role[]).map((role) => (
                <button
                  key={role}
                  onClick={() => setActiveRole(role)}
                  className={cn(
                    'w-full rounded-md py-2 text-sm font-medium transition-colors',
                    activeRole === role
                      ? 'bg-card text-card-foreground shadow'
                      : 'text-muted-foreground hover:bg-card/50'
                  )}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
              Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
