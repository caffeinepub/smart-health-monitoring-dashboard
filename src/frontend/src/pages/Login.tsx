import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Activity, Heart, Thermometer } from 'lucide-react';

export default function Login() {
  const { login, loginStatus, identity } = useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (identity) {
      navigate({ to: '/dashboard' });
    }
  }, [identity, navigate]);

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: any) {
      console.error('Login error:', error);
      if (error.message === 'User is already authenticated') {
        navigate({ to: '/dashboard' });
      }
    }
  };

  const isLoggingIn = loginStatus === 'logging-in';

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-50 via-background to-medical-100">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="p-3 bg-medical-500 rounded-2xl">
                <Activity className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-5xl font-bold text-foreground">Health Monitor</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real-time patient vital monitoring system for healthcare professionals
            </p>
          </div>

          {/* Hero Banner */}
          <div className="mb-12 rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="/assets/generated/hero-banner.dim_1200x400.png"
              alt="Health Monitoring Dashboard"
              className="w-full h-auto"
            />
          </div>

          {/* Login Card */}
          <div className="max-w-md mx-auto bg-card border border-border rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold text-center mb-6">Healthcare Professional Access</h2>
            <p className="text-muted-foreground text-center mb-8">
              Secure authentication required to access patient monitoring dashboard
            </p>
            <Button
              onClick={handleLogin}
              disabled={isLoggingIn}
              className="w-full h-12 text-lg bg-medical-500 hover:bg-medical-600 text-white"
              size="lg"
            >
              {isLoggingIn ? 'Authenticating...' : 'Login to Dashboard'}
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
            <div className="bg-card border border-border rounded-xl p-6 text-center">
              <div className="inline-flex p-3 bg-medical-100 rounded-full mb-4">
                <Heart className="w-8 h-8 text-medical-600" />
              </div>
              <h3 className="font-semibold mb-2">Real-Time Monitoring</h3>
              <p className="text-sm text-muted-foreground">
                Track heart rate, SPO2, and temperature continuously
              </p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6 text-center">
              <div className="inline-flex p-3 bg-warning-100 rounded-full mb-4">
                <Activity className="w-8 h-8 text-warning-600" />
              </div>
              <h3 className="font-semibold mb-2">Critical Alerts</h3>
              <p className="text-sm text-muted-foreground">
                Instant notifications for abnormal vital signs
              </p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6 text-center">
              <div className="inline-flex p-3 bg-medical-100 rounded-full mb-4">
                <Thermometer className="w-8 h-8 text-medical-600" />
              </div>
              <h3 className="font-semibold mb-2">Historical Data</h3>
              <p className="text-sm text-muted-foreground">
                View trends and patterns over time
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Health Monitor. Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                window.location.hostname
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-medical-600 hover:text-medical-700 font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
