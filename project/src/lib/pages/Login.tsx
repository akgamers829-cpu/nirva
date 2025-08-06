import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "../../contexts/AuthContext";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Brain, Heart, Users } from "lucide-react";

const Login = () => {
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (role: 'doctor' | 'hr' | 'user') => {
    setLoading(true);
    setError("");
    
    try {
      // For demo purposes, using predefined credentials
      // In production, you'd validate against a proper user database
      let credentials;
      
      if (role === 'doctor') {
        credentials = { email: "doctor@nirvaha.com", password: "doctor123" };
      } else if (role === 'hr') {
        credentials = { email: "hr@nirvaha.com", password: "hr123" };
      } else {
        credentials = { email: email, password: password };
      }

      await signInWithEmailAndPassword(auth, credentials.email, credentials.password);
      
      // Redirect based on role
      if (role === 'doctor') {
        navigate("/dashboard/doctor");
      } else if (role === 'hr') {
        navigate("/dashboard/hr");
      } else {
        navigate("/"); // User stays on main page
      }
    } catch (error) {
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  const handleDoctorLogin = () => {
    handleLogin('doctor');
  };

  const handleHRLogin = () => {
    handleLogin('hr');
  };

  const handleUserLogin = () => {
    handleLogin('user');
  };

  return (
    <div className="min-h-screen bg-calm-gradient flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Brain className="h-12 w-12 text-primary mr-2" />
            <h1 className="text-3xl font-bold bg-wellness-gradient bg-clip-text text-transparent">
              Nirvaha
            </h1>
          </div>
          <p className="text-muted-foreground">Mental Wellness Platform</p>
        </div>

        <Card className="shadow-card">
          <CardHeader className="text-center">
            <CardTitle>Welcome Back</CardTitle>
            <CardDescription>
              Sign in to access your dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}
            <Tabs defaultValue="user" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="user" className="flex items-center gap-2">
                  <Brain className="h-4 w-4" />
                  User
                </TabsTrigger>
                <TabsTrigger value="doctor" className="flex items-center gap-2">
                  <Heart className="h-4 w-4" />
                  Doctor
                </TabsTrigger>
                <TabsTrigger value="hr" className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  HR Professional
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="user" className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label htmlFor="user-email">Email</Label>
                  <Input
                    id="user-email"
                    type="email"
                    placeholder="user@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="user-password">Password</Label>
                  <Input
                    id="user-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button 
                  onClick={handleUserLogin}
                  disabled={loading || !email || !password}
                  className="w-full bg-primary hover:bg-primary-dark transition-smooth"
                >
                  {loading ? "Signing in..." : "Sign in as User"}
                </Button>
              </TabsContent>
              
              <TabsContent value="doctor" className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label htmlFor="doctor-email">Email</Label>
                  <Input
                    id="doctor-email"
                    type="email"
                    placeholder="doctor@nirvaha.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="doctor-password">Password</Label>
                  <Input
                    id="doctor-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button 
                  onClick={handleDoctorLogin}
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary-dark transition-smooth"
                >
                  {loading ? "Signing in..." : "Sign in as Doctor"}
                </Button>
              </TabsContent>
              
              <TabsContent value="hr" className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label htmlFor="hr-email">Email</Label>
                  <Input
                    id="hr-email"
                    type="email"
                    placeholder="hr@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hr-password">Password</Label>
                  <Input
                    id="hr-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button 
                  onClick={handleHRLogin}
                  disabled={loading}
                  className="w-full bg-secondary hover:bg-secondary-light transition-smooth"
                >
                  {loading ? "Signing in..." : "Sign in as HR Professional"}
                </Button>
              </TabsContent>
            </Tabs>
            
            <div className="mt-6 text-center text-sm text-muted-foreground">
              Don't have an account? Contact your administrator
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;