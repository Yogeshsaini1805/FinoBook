import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Eye, EyeOff, Lock, User, ShieldAlert } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { useAuthStore } from '../store/authStore';

const Login: React.FC = () => {
  const { loginAsAdmin, loginAsViewer, loginError, clearError } = useAuthStore();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = loginAsAdmin(password);
    if (ok) navigate('/', { replace: true });
  };

  const handleViewerLogin = () => {
    loginAsViewer();
    navigate('/', { replace: true });
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (loginError) clearError();
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 w-full max-w-sm mx-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 mb-4">
            <TrendingUp className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">FinTrack</h1>
          <p className="text-xs text-muted-foreground mt-1">Personal Finance Dashboard</p>
        </div>

        {/* Card */}
        <div className="rounded-lg border border-border bg-card shadow-card overflow-hidden">
          {/* Admin section */}
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <ShieldAlert className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Administrator Access
              </span>
            </div>

            <form onSubmit={handleAdminSubmit} className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={handlePasswordChange}
                    placeholder="Enter admin password"
                    className="pr-9"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword
                      ? <EyeOff className="h-3.5 w-3.5" />
                      : <Eye className="h-3.5 w-3.5" />
                    }
                  </button>
                </div>
                {loginError && (
                  <p className="text-[11px] text-destructive flex items-center gap-1 mt-1">
                    <Lock className="h-3 w-3 shrink-0" />
                    {loginError}
                  </p>
                )}
              </div>

              <Button type="submit" className="w-full" size="default">
                Sign in as Admin
              </Button>
            </form>
          </div>

          <Separator />

          {/* Viewer section */}
          <div className="p-6">
            <div className="flex items-center gap-2 mb-3">
              <User className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Viewer Access
              </span>
            </div>
            <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
              Read-only access. No password required.
            </p>
            <Button
              variant="outline"
              className="w-full"
              onClick={handleViewerLogin}
            >
              Continue as Viewer
            </Button>
          </div>
        </div>

        {/* Demo hint */}
        <p className="text-center text-[11px] text-muted-foreground mt-4">
          Demo password:{' '}
          <code className="font-mono text-foreground/60 bg-muted px-1 py-0.5 rounded text-[10px]">
            admin@2026
          </code>
        </p>
      </div>
    </div>
  );
};

export default Login;
