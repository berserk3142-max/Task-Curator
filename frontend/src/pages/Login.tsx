import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/api/auth/login', { email, password });
      login(data.token, data.user);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-md">
        {/* Editorial Masthead */}
        <div className="text-center mb-12">
          <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center font-serif font-bold text-xl mx-auto mb-4">
            T
          </div>
          <h1 className="font-serif text-4xl font-light text-primary tracking-tight mb-2">TaskFlow</h1>
          <p className="label-caps text-muted-foreground">Task Curator • Est. 2024</p>
        </div>

        {/* Login Card — parchment style */}
        <div className="bg-card border border-border p-8">
          <div className="border-b-2 border-primary pb-3 mb-6">
            <h2 className="font-serif text-2xl text-primary">Sign In</h2>
            <p className="text-sm text-muted-foreground mt-1">Resume your editorial session</p>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-6 rounded-none">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="login-email" className="label-caps text-muted-foreground">
                Email Address
              </Label>
              <Input
                id="login-email"
                type="email"
                placeholder="curator@taskflow.dev"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="h-12 rounded-none border-border bg-background font-sans text-sm focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="login-password" className="label-caps text-muted-foreground">
                Password
              </Label>
              <Input
                id="login-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="h-12 rounded-none border-border bg-background font-sans text-sm focus:border-primary"
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-none font-sans text-sm font-semibold tracking-wide"
            >
              {loading ? 'Authenticating…' : 'Enter the Archive →'}
            </Button>
          </form>

          <div className="hairline-t mt-6 pt-4">
            <p className="text-sm text-muted-foreground text-center">
              No account?{' '}
              <Link to="/signup" className="text-secondary font-semibold hover:underline underline-offset-4">
                Create one
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
