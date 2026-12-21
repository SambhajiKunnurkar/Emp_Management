import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, isAdmin } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const { data } = await api.get('/dashboard/summary');
        setSummary(data);
      } catch {
        toast.error('Failed to load dashboard metrics.');
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  const total = summary?.totalEmployees ?? 0;
  const active = summary?.activeEmployees ?? 0;
  const inactive = summary?.inactiveEmployees ?? 0;
  const activeRate = total > 0 ? Math.round((active / total) * 100) : 0;
  const departments = summary?.employeesByDepartment ?? [];
  const maxDeptCount = Math.max(...departments.map((d) => d.employeeCount), 1);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="animate-fade-up flex flex-col justify-between gap-4 rounded-3xl bg-[var(--color-forest)] p-7 text-white shadow-sm sm:flex-row sm:items-end sm:p-9">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-emerald-200/80">
            Workforce Overview
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Good day, {user?.fullName?.split(' ')[0] || 'Team'}
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-emerald-100/75">
            Track headcount health, department capacity, and active team status in one place.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/employees"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-forest)] transition hover:bg-emerald-50"
          >
            View Directory
          </Link>
          {isAdmin && (
            <Link
              to="/employees/add"
              className="rounded-full bg-[var(--color-terracotta)] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
            >
              + Add Employee
            </Link>
          )}
        </div>
      </div>

      {loading ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-32 animate-pulse rounded-2xl border border-[var(--color-border-subtle)] bg-white"
            />
          ))}
        </div>
      ) : (
        <>
          <div className="animate-fade-up mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Total Employees
              </p>
              <p className="mt-3 text-4xl font-bold tracking-tight text-[var(--color-ink)]">
                {total}
              </p>
              <p className="mt-2 text-xs text-[var(--color-muted)]">
                Across {departments.length} departments
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Active
              </p>
              <p className="mt-3 text-4xl font-bold tracking-tight text-[var(--color-forest)]">
                {active}
              </p>
              <p className="mt-2 text-xs text-emerald-700">Currently onboarded</p>
            </div>

            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-terracotta)]">
                Inactive
              </p>
              <p className="mt-3 text-4xl font-bold tracking-tight text-[var(--color-ink)]">
                {inactive}
              </p>
              <p className="mt-2 text-xs text-[var(--color-muted)]">On leave or offboarded</p>
            </div>

            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-sage)] p-6 transition hover:-translate-y-0.5 hover:shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-forest)]">
                Active Ratio
              </p>
              <p className="mt-3 text-4xl font-bold tracking-tight text-[var(--color-forest)]">
                {activeRate}%
              </p>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/80">
                <div
                  className="h-full rounded-full bg-[var(--color-forest)] transition-all duration-700"
                  style={{ width: `${activeRate}%` }}
                />
              </div>
            </div>
          </div>

          <div className="animate-fade-up mt-8 grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 lg:col-span-2">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-[var(--color-ink)]">
                    Headcount by Department
                  </h2>
                  <p className="text-xs text-[var(--color-muted)]">
                    Live distribution across your organization
                  </p>
                </div>
                <Link
                  to="/departments"
                  className="text-xs font-semibold text-[var(--color-forest)] underline underline-offset-4"
                >
                  Manage
                </Link>
              </div>

              {departments.length === 0 ? (
                <div className="mt-8 rounded-xl border border-dashed border-[var(--color-border-subtle)] p-8 text-center">
                  <p className="text-sm text-[var(--color-muted)]">
                    No departments yet. Create your first department to organize employees.
                  </p>
                </div>
              ) : (
                <div className="mt-6 space-y-4">
                  {departments.map((dept) => {
                    const widthPct = Math.round((dept.employeeCount / maxDeptCount) * 100);
                    return (
                      <div key={dept.departmentId}>
                        <div className="mb-1.5 flex items-center justify-between text-sm">
                          <span className="font-medium text-[var(--color-ink)]">
                            {dept.departmentName}
                          </span>
                          <span className="font-semibold text-[var(--color-forest)]">
                            {dept.employeeCount}
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--color-canvas)]">
                          <div
                            className="h-full rounded-full bg-[var(--color-terracotta)] transition-all duration-700"
                            style={{ width: `${dept.employeeCount > 0 ? Math.max(widthPct, 6) : 0}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6">
              <h2 className="text-base font-bold text-[var(--color-ink)]">Quick Actions</h2>
              <p className="text-xs text-[var(--color-muted)]">Jump straight into daily workflows</p>

              <div className="mt-5 space-y-2.5">
                <Link
                  to="/employees"
                  className="flex items-center justify-between rounded-xl border border-[var(--color-border-subtle)] px-4 py-3 text-sm font-medium text-[var(--color-ink)] transition hover:border-[var(--color-forest)]/40 hover:bg-[var(--color-canvas)]"
                >
                  <span>Browse Employees</span>
                  <span className="text-[var(--color-muted)]">→</span>
                </Link>
                <Link
                  to="/departments"
                  className="flex items-center justify-between rounded-xl border border-[var(--color-border-subtle)] px-4 py-3 text-sm font-medium text-[var(--color-ink)] transition hover:border-[var(--color-forest)]/40 hover:bg-[var(--color-canvas)]"
                >
                  <span>View Departments</span>
                  <span className="text-[var(--color-muted)]">→</span>
                </Link>
                <Link
                  to="/profile"
                  className="flex items-center justify-between rounded-xl border border-[var(--color-border-subtle)] px-4 py-3 text-sm font-medium text-[var(--color-ink)] transition hover:border-[var(--color-forest)]/40 hover:bg-[var(--color-canvas)]"
                >
                  <span>Account & Role</span>
                  <span className="text-[var(--color-muted)]">→</span>
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </main>
  );
}