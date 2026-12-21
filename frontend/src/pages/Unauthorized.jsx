import { Link } from 'react-router-dom';

export default function Unauthorized() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-rose-600">403 Forbidden</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">Access Denied</h1>
      <p className="mt-2 max-w-md text-sm text-slate-600">
        You do not have permission to view this page. Admin privileges are required.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}