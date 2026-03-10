import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50">
      <div className="text-center space-y-4">
        <h1 className="text-foreground" style={{
          fontSize: 'var(--font-display)',
          fontWeight: 'var(--font-display-weight)',
          lineHeight: 'var(--font-display-line)',
        }}>
          404
        </h1>
        <p className="text-neutral-600" style={{
          fontSize: 'var(--font-h3)',
          fontWeight: 'var(--font-h3-weight)',
          lineHeight: 'var(--font-h3-line)',
        }}>
          Oops! Page not found
        </p>
        <a
          href="/"
          className="inline-block text-primary hover:text-primary-hover underline transition-colors"
          style={{
            fontSize: 'var(--font-body-lg)',
            fontWeight: 'var(--font-body-lg-weight)',
            lineHeight: 'var(--font-body-lg-line)',
          }}
        >
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
