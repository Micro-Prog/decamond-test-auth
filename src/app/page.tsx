// src/app/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button/Button';
import { userStorage } from '@/lib/storage/user';
import styles from './page.module.scss';

export default function HomePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const user = userStorage.get();
    setIsAuthenticated(!!user);
    setIsLoading(false);
  }, []);

  const handleGetStarted = () => {
    if (isAuthenticated) {
      router.push('/dashboard');
    } else {
      router.push('/auth');
    }
  };

  const handleDashboard = () => {
    router.push('/dashboard');
  };

  const handleAuth = () => {
    router.push('/auth');
  };

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* Floating Background Elements */}
      <div className={styles.backgroundElements}>
        <div className={styles.floatingElement1}></div>
        <div className={styles.floatingElement2}></div>
        <div className={styles.floatingElement3}></div>
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        <div className={styles.navContent}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="url(#gradient)" />
                <path
                  d="M16 8L24 16L16 24L8 16L16 8Z"
                  fill="white"
                  fillOpacity="0.9"
                />
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="32" y2="32">
                    <stop stopColor="#667eea" />
                    <stop offset="1" stopColor="#764ba2" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className={styles.logoText}>AuthApp</span>
          </div>
          
          <div className={styles.navActions}>
            {isAuthenticated ? (
              <Button variant="outline" onClick={handleDashboard}>
                Dashboard
              </Button>
            ) : (
              <Button variant="outline" onClick={handleAuth}>
                Sign In
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <h1 className={styles.heroTitle}>
                <span className={styles.titleLine1}>Secure Authentication</span>
                <span className={styles.titleLine2}>Made Simple</span>
              </h1>
              <p className={styles.heroDescription}>
                Experience seamless user authentication with our modern, secure, and 
                beautifully designed system. Built with Next.js 15 and TypeScript for 
                maximum performance and reliability.
              </p>
              
              <div className={styles.heroActions}>
                <Button 
                  size="lg" 
                  onClick={handleGetStarted}
                  className={styles.primaryButton}
                >
                  {isAuthenticated ? 'Go to Dashboard' : 'Get Started'}
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => router.push('/auth')}
                  className={styles.secondaryButton}
                >
                  Try Demo
                </Button>
              </div>

              {/* Status Badge */}
              {isAuthenticated && (
                <div className={styles.statusBadge}>
                  <div className={styles.statusDot}></div>
                  <span>You're signed in</span>
                </div>
              )}
            </div>

            {/* Hero Visual */}
            <div className={styles.heroVisual}>
              <div className={styles.mockup}>
                <div className={styles.mockupWindow}>
                  <div className={styles.mockupHeader}>
                    <div className={styles.mockupDots}>
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                  <div className={styles.mockupContent}>
                    <div className={styles.mockupForm}>
                      <div className={styles.mockupTitle}>Welcome Back</div>
                      <div className={styles.mockupInput}></div>
                      <div className={styles.mockupButton}></div>
                    </div>
                  </div>
                </div>
                <div className={styles.mockupShadow}></div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className={styles.features}>
          <div className={styles.featuresContent}>
            <h2 className={styles.featuresTitle}>Why Choose Our Authentication?</h2>
            <div className={styles.featuresGrid}>
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 1L3 5L12 9L21 5L12 1Z" />
                    <path d="M3 17L12 21L21 17" />
                    <path d="M3 12L12 16L21 12" />
                  </svg>
                </div>
                <h3>Modern Architecture</h3>
                <p>Built with Next.js 15, TypeScript, and modern React patterns for optimal performance.</p>
              </div>

              <div className={styles.featureCard}>
                <div className={styles.featureIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="M21 15L16 10L5 21" />
                  </svg>
                </div>
                <h3>Beautiful Design</h3>
                <p>Glassmorphism effects, smooth animations, and responsive design for all devices.</p>
              </div>

              <div className={styles.featureCard}>
                <div className={styles.featureIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 12L11 14L15 10" />
                    <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" />
                  </svg>
                </div>
                <h3>Form Validation</h3>
                <p>Schema-based validation with Zod for robust error handling and user feedback.</p>
              </div>

              <div className={styles.featureCard}>
                <div className={styles.featureIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12A10 10 0 1 1 5.93 7.5" />
                    <polyline points="22,4 12,14.01 9,11.01" />
                  </svg>
                </div>
                <h3>Secure & Fast</h3>
                <p>Implements best practices for security while maintaining lightning-fast performance.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className={styles.techStack}>
          <div className={styles.techContent}>
            <h2 className={styles.techTitle}>Powered by Modern Technology</h2>
            <div className={styles.techGrid}>
              <div className={styles.techItem}>
                <div className={styles.techIcon}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 01-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 00-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 00-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 01-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 01-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 01.174-.143c.096-.047.134-.051.54-.051.478 0 .558.018.682.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 004.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 002.466-2.163 11.944 11.944 0 002.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747C19.746 4.347 17.18 1.062 13.287.19a10.94 10.94 0 00-2.718-.312c-.329-.014-.327-.014-.997.006z"/>
                  </svg>
                </div>
                <span>Next.js 15</span>
              </div>
              <div className={styles.techItem}>
                <div className={styles.techIcon}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/>
                  </svg>
                </div>
                <span>TypeScript</span>
              </div>
              <div className={styles.techItem}>
                <div className={styles.techIcon}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44a23.476 23.476 0 0 0-3.107-.534A23.892 23.892 0 0 0 12.769 4.7c1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442a22.73 22.73 0 0 0-3.113.538 15.02 15.02 0 0 1-.254-1.42c-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87a25.64 25.64 0 0 1-4.412.005 26.64 26.64 0 0 1-1.183-1.86c-.372-.64-.71-1.29-1.018-1.946a25.17 25.17 0 0 1 1.013-1.954c.38-.66.773-1.286 1.18-1.868A25.245 25.245 0 0 1 12 8.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.788-.632 1.18-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.012-.393zm7.26 0c.695.11 1.37.245 2.068.387-.18.632-.405 1.282-.66 1.933a25.952 25.952 0 0 0-1.408-2.32zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005 1.563-2.69 3.064-5.486 3.747a23.106 23.106 0 0 0-.723-.129 25.1 25.1 0 0 0 1.248-2.82 26.049 26.049 0 0 0-1.2-2.87c.272-.043.544-.09.813-.14zm-13.395.004c.266.044.533.085.76.127a25.109 25.109 0 0 0-1.207 2.806 26.171 26.171 0 0 0 1.195 2.84c-.272.043-.54.093-.81.142-2.735-.697-5.377-2.192-5.377-3.74 0-.747 1.09-1.692 2.75-2.438.430-.19.9-.353 1.39-.497zm7.263 2.077c.393.757.730 1.533 1.05 2.313.32.78.602 1.569.85 2.364.247.794.46 1.592.639 2.39-.537.082-1.086.157-1.642.225-.557-.083-1.107-.159-1.614-.233.18-.8.397-1.604.651-2.407.253-.78.53-1.556.839-2.334.31-.777.636-1.55.978-2.324.342.774.668 1.547.98 2.324zm-1.979 6.187c.445.104.912.019 1.346.019.434 0 .901.085 1.346-.02-.44.572-.895 1.095-1.346 1.565-.455-.47-.91-.993-1.346-1.564z"/>
                  </svg>
                </div>
                <span>React</span>
              </div>
              <div className={styles.techItem}>
                <div className={styles.techIcon}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c6.627 0 12 5.373 12 12 0 6.627-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0zM8.951 9.404c0-.397.32-.718.718-.718.397 0 .718.32.718.718 0 .397-.32.718-.718.718-.397 0-.718-.32-.718-.718zm6.26 0c0-.397.32-.718.718-.718.397 0 .718.32.718.718 0 .397-.32.718-.718.718-.397 0-.718-.32-.718-.718zM2.692 17.59c.073.148.198.265.348.325a.694.694 0 00.524-.017 9.926 9.926 0 018.872 0c.177.073.374.056.524.017.15-.06.275-.177.348-.325C14.821 15.767 16.364 13.61 17.308 11c.31-.857 1.393-.857 1.703 0 .944 2.61 2.487 4.767 4.001 6.59.073.148.198.265.348.325a.694.694 0 00.524-.017 9.926 9.926 0 018.872 0z"/>
                  </svg>
                </div>
                <span>SCSS</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerLeft}>
            <div className={styles.footerLogo}>
              <div className={styles.logoIcon}>
                <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
                  <rect width="32" height="32" rx="8" fill="url(#footerGradient)" />
                  <path
                    d="M16 8L24 16L16 24L8 16L16 8Z"
                    fill="white"
                    fillOpacity="0.9"
                  />
                  <defs>
                    <linearGradient id="footerGradient" x1="0" y1="0" x2="32" y2="32">
                      <stop stopColor="#667eea" />
                      <stop offset="1" stopColor="#764ba2" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span>AuthApp</span>
            </div>
            <p className={styles.footerDescription}>
              Modern authentication system built with Next.js 15 and TypeScript.
            </p>
          </div>
          
          <div className={styles.footerRight}>
            <div className={styles.footerLinks}>
              <a href="#" className={styles.footerLink}>Documentation</a>
              <a href="https://github.com/Micro-Prog" className={styles.footerLink}>GitHub</a>
              <a href="#" className={styles.footerLink}>Support</a>
            </div>
          </div>
        </div>
        
        <div className={styles.footerBottom}>
          <p>&copy; 2024 AuthApp. Built with ❤️ using Next.js 15.</p>
        </div>
      </footer>
    </div>
  );
}