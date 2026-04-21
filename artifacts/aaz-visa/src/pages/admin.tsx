import { useState, useEffect } from "react";
import { useAdminLogin, useGetAdminStats, useListApplications, useUpdateApplicationStatus } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

export default function Admin() {
  const [token, setToken] = useState(localStorage.getItem("adminToken") || "");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();

  const loginMutation = useAdminLogin();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate(
      { data: { username, email, password } },
      {
        onSuccess: (res) => {
          if (res.success) {
            setToken(res.token);
            localStorage.setItem("adminToken", res.token);
            toast({ title: res.message || "Welcome back!" });
          } else {
            toast({
              title: "Access Denied",
              description: "Owner only. Please check your credentials.",
              variant: "destructive",
            });
          }
        },
        onError: () => {
          toast({
            title: "Access Denied",
            description: "Owner only. Please check your credentials.",
            variant: "destructive",
          });
        },
      }
    );
  };

  const handleLogout = () => {
    setToken("");
    localStorage.removeItem("adminToken");
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-2 border-amber-400/30 shadow-2xl">
          <CardHeader className="space-y-2">
            <div className="mx-auto w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-2xl font-bold text-slate-900">
              AA
            </div>
            <CardTitle className="text-center text-2xl text-gradient-gold">
              AAZ VISA Owner Panel
            </CardTitle>
            <p className="text-center text-sm text-muted-foreground">
              Private access — Abhishek Ahirwar only
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Username</label>
                <Input
                  type="text"
                  placeholder="Abhishek AAZ VISA"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Email</label>
                <Input
                  type="email"
                  placeholder="info.aazvisa@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Password</label>
                <Input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-900 font-semibold hover:opacity-90"
                disabled={loginMutation.isPending}
              >
                {loginMutation.isPending ? <Loader2 className="animate-spin mr-2 w-4 h-4" /> : null}
                Sign In
              </Button>
              <p className="text-center text-[11px] text-muted-foreground pt-2">
                Unauthorized access is prohibited.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <AdminDashboard onLogout={handleLogout} token={token} />;
}

function AdminDashboard({ onLogout, token }: { onLogout: () => void, token: string }) {
  const { data: stats, isLoading: statsLoading } = useGetAdminStats({
    request: { headers: { Authorization: `Bearer ${token}` } }
  });
  
  const { data: appData, isLoading: appsLoading, refetch } = useListApplications(
    { page: 1, limit: 100 },
    { request: { headers: { Authorization: `Bearer ${token}` } } }
  );

  const updateStatus = useUpdateApplicationStatus();
  const { toast } = useToast();

  const handleStatusChange = (id: number, status: string) => {
    updateStatus.mutate(
      { id, data: { status: status as any } },
      {
        onSuccess: () => {
          toast({ title: "Status updated" });
          refetch();
        },
        onError: () => {
          toast({ title: "Failed to update status", variant: "destructive" });
        }
      }
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gradient-gold">AAZ Admin Dashboard</h1>
          <Button variant="outline" onClick={onLogout}>Logout</Button>
        </div>

        {statsLoading ? (
          <div className="flex justify-center p-12"><Loader2 className="animate-spin w-8 h-8" /></div>
        ) : stats ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Applications</CardTitle></CardHeader><CardContent><div className="text-3xl font-bold">{stats.totalApplications}</div></CardContent></Card>
            <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle></CardHeader><CardContent><div className="text-3xl font-bold">{stats.pendingApplications}</div></CardContent></Card>
            <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Approved</CardTitle></CardHeader><CardContent><div className="text-3xl font-bold">{stats.approvedApplications}</div></CardContent></Card>
            <Card><CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">Total Visitors</CardTitle></CardHeader><CardContent><div className="text-3xl font-bold">{stats.totalVisitors}</div></CardContent></Card>
          </div>
        ) : null}

        <Card>
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
          </CardHeader>
          <CardContent>
            {appsLoading ? (
              <div className="flex justify-center p-12"><Loader2 className="animate-spin w-8 h-8" /></div>
            ) : appData?.applications ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Destination</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {appData.applications.map(app => (
                      <TableRow key={app.id}>
                        <TableCell className="font-mono text-xs">{app.applicationNumber}</TableCell>
                        <TableCell>{app.fullName}</TableCell>
                        <TableCell>
                          <div className="text-sm">{app.countryCode} {app.mobile}</div>
                          <div className="text-xs text-muted-foreground">{app.email}</div>
                        </TableCell>
                        <TableCell>{app.visaType}</TableCell>
                        <TableCell>{app.destination}</TableCell>
                        <TableCell>
                          <Badge variant={app.status === 'approved' ? 'default' : app.status === 'rejected' ? 'destructive' : 'secondary'}>
                            {app.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Select 
                            defaultValue={app.status} 
                            onValueChange={(val) => handleStatusChange(app.id, val)}
                          >
                            <SelectTrigger className="w-32 h-8 text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="processing">Processing</SelectItem>
                              <SelectItem value="approved">Approved</SelectItem>
                              <SelectItem value="rejected">Rejected</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div>No applications found.</div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
