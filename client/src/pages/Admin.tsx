import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Lock, Search, LogOut, Hexagon } from "lucide-react";
import type { HelpRequest, StudentApplication } from "@shared/schema";

export default function Admin() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [cityFilter, setCityFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  useEffect(() => {
    fetch("/api/admin/me", { credentials: "include" })
      .then((res) => {
        if (res.ok) setAuthenticated(true);
      })
      .catch(() => {})
      .finally(() => setCheckingSession(false));
  }, []);

  const handleLogin = async () => {
    setLoginLoading(true);
    setLoginError("");
    try {
      const res = await apiRequest("POST", "/api/admin/login", { password });
      if (res.ok) {
        setAuthenticated(true);
      }
    } catch {
      setLoginError("Incorrect password. Please try again.");
    } finally {
      setLoginLoading(false);
    }
  };

  if (checkingSession) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background" data-testid="admin-login">
        <Card className="w-full max-w-sm p-8">
          <div className="text-center mb-6">
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <Lock className="w-7 h-7 text-primary" />
              </div>
            </div>
            <h1 className="text-2xl font-serif font-bold text-foreground">Admin Access</h1>
            <p className="text-sm text-muted-foreground mt-1">Enter the admin password to continue</p>
          </div>

          <div className="space-y-4">
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              data-testid="input-admin-password"
            />
            {loginError && (
              <p className="text-sm text-destructive" data-testid="text-login-error">{loginError}</p>
            )}
            <Button onClick={handleLogin} className="w-full" disabled={loginLoading} data-testid="button-admin-login">
              {loginLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Log In"}
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const handleLogout = async () => {
    try {
      await apiRequest("POST", "/api/admin/logout");
    } catch {}
    setAuthenticated(false);
  };

  return <AdminDashboard searchTerm={searchTerm} setSearchTerm={setSearchTerm} cityFilter={cityFilter} setCityFilter={setCityFilter} categoryFilter={categoryFilter} setCategoryFilter={setCategoryFilter} onLogout={handleLogout} />;
}

function AdminDashboard({
  searchTerm,
  setSearchTerm,
  cityFilter,
  setCityFilter,
  categoryFilter,
  setCategoryFilter,
  onLogout,
}: {
  searchTerm: string;
  setSearchTerm: (v: string) => void;
  cityFilter: string;
  setCityFilter: (v: string) => void;
  categoryFilter: string;
  setCategoryFilter: (v: string) => void;
  onLogout: () => void;
}) {
  const helpRequests = useQuery<HelpRequest[]>({
    queryKey: ["/api/admin/help-requests"],
  });

  const studentApps = useQuery<StudentApplication[]>({
    queryKey: ["/api/admin/student-applications"],
  });

  const filteredRequests = (helpRequests.data || []).filter((r) => {
    const matchesSearch =
      !searchTerm ||
      r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.email && r.email.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCity = cityFilter === "all" || r.city.toLowerCase().includes(cityFilter.toLowerCase());
    const matchesCategory = categoryFilter === "all" || (r.taskCategories && r.taskCategories.includes(categoryFilter));
    return matchesSearch && matchesCity && matchesCategory;
  });

  const filteredApps = (studentApps.data || []).filter((a) => {
    return (
      !searchTerm ||
      a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.school.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const uniqueCities = Array.from(new Set((helpRequests.data || []).map((r) => r.city)));
  const uniqueCategories = Array.from(new Set((helpRequests.data || []).flatMap((r) => r.taskCategories || [])));

  return (
    <div className="min-h-screen bg-background" data-testid="admin-dashboard">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 h-16">
          <div className="flex items-center gap-2">
            <Hexagon className="h-6 w-6 text-primary fill-primary/20" />
            <span className="font-serif text-lg font-bold text-foreground">Admin Dashboard</span>
          </div>
          <Button variant="ghost" onClick={onLogout} data-testid="button-admin-logout">
            <LogOut className="h-4 w-4 mr-2" />
            Log Out
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="input-admin-search"
            />
          </div>
        </div>

        <Tabs defaultValue="help-requests" className="w-full">
          <TabsList className="mb-6" data-testid="tabs-admin">
            <TabsTrigger value="help-requests" data-testid="tab-admin-help-requests">
              Help Requests
              {helpRequests.data && (
                <Badge variant="secondary" className="ml-2">{helpRequests.data.length}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="student-apps" data-testid="tab-admin-student-apps">
              Student Applications
              {studentApps.data && (
                <Badge variant="secondary" className="ml-2">{studentApps.data.length}</Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="help-requests">
            <div className="flex flex-wrap gap-3 mb-6">
              <Select value={cityFilter} onValueChange={setCityFilter}>
                <SelectTrigger className="w-[180px]" data-testid="select-filter-city">
                  <SelectValue placeholder="Filter by city" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cities</SelectItem>
                  {uniqueCities.map((city) => (
                    <SelectItem key={city} value={city}>{city}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-[200px]" data-testid="select-filter-category">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {uniqueCategories.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {helpRequests.isLoading ? (
              <div className="flex justify-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : filteredRequests.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">No help requests found.</p>
              </Card>
            ) : (
              <div className="overflow-x-auto">
                <Table data-testid="table-help-requests">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Who</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>City</TableHead>
                      <TableHead>Tasks</TableHead>
                      <TableHead>Urgency</TableHead>
                      <TableHead>Details</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRequests.map((r) => (
                      <TableRow key={r.id} data-testid={`row-help-request-${r.id}`}>
                        <TableCell className="whitespace-nowrap text-sm">
                          {new Date(r.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs">{r.whoIsBooking}</Badge>
                        </TableCell>
                        <TableCell className="font-medium">{r.name}</TableCell>
                        <TableCell className="text-sm">{r.phone}</TableCell>
                        <TableCell className="text-sm">{r.city}</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {(r.taskCategories || []).map((cat) => (
                              <Badge key={cat} variant="secondary" className="text-xs">{cat}</Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={r.urgency === "this-week" ? "default" : "outline"}
                            className="text-xs"
                          >
                            {r.urgency}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">
                          {r.details || "—"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </TabsContent>

          <TabsContent value="student-apps">
            {studentApps.isLoading ? (
              <div className="flex justify-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : filteredApps.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">No student applications found.</p>
              </Card>
            ) : (
              <div className="overflow-x-auto">
                <Table data-testid="table-student-apps">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>School</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Skills</TableHead>
                      <TableHead>Availability</TableHead>
                      <TableHead>Transport</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredApps.map((a) => (
                      <TableRow key={a.id} data-testid={`row-student-app-${a.id}`}>
                        <TableCell className="whitespace-nowrap text-sm">
                          {new Date(a.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="font-medium">{a.name}</TableCell>
                        <TableCell className="text-sm">{a.school}</TableCell>
                        <TableCell className="text-sm">{a.email}</TableCell>
                        <TableCell className="text-sm">{a.phone}</TableCell>
                        <TableCell className="max-w-[200px]">
                          <div className="flex flex-wrap gap-1">
                            {a.skills.slice(0, 2).map((s) => (
                              <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
                            ))}
                            {a.skills.length > 2 && (
                              <Badge variant="outline" className="text-xs">+{a.skills.length - 2}</Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{a.availability}</TableCell>
                        <TableCell className="text-sm">{a.hasTransportation}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
