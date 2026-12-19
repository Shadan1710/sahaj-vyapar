import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="text-center py-16">
      <h1 className="text-3xl font-bold text-primary mb-2">404</h1>
      <p className="text-muted mb-6">Page not found</p>
      <Link to="/" className="text-primary font-medium underline">
        Go home
      </Link>
    </div>
  );
}
