import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const { data } = await api.get(`/employees/${id}`);
        setEmployee(data);
      } catch {
        toast.error('Employee not found.');
        navigate('/employees');
      } finally {
        setLoading(false);
      }
    };
    fetchEmployee();
  }, [id, navigate]);

  if (loading || !employee) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center text-sm text-[var(--color-muted)]">
        Loading details...
      </div>
    );
  }

  const initials = `${employee.firstName?.[0] || ''}${employee.lastName?.[0] || ''}`.toUpperCase();

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-4 flex items-center justify-between">
        <Link
          to="/employees"
          className="text-xs font-semibold text-[var(--color-forest)] hover:underline"
        >
          ← Back to Employees
        </Link>
        {isAdmin && (
          <Link
            to={`/employees/edit/${employee.employeeId}`}
            className="rounded-full bg-[var(--color-forest)] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[var(--color-forest-light)]"
          >
            Edit Profile
          </Link>
        )}
      </div>

      <div className="animate-fade-up overflow-hidden rounded-3xl border border-[var(--color-border-subtle)] bg-white">
        <div className="bg-[var(--color-forest)] px-8 py-7 text-white">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-xl font-bold text-white">
                {initials}
              </div>
              <div>
                <h1 className="text-2xl font-bold">
                  {employee.firstName} {employee.lastName}
                </h1>
                <p className="text-sm text-emerald-100/80">
                  {employee.designation} • {employee.departmentName}
                </p>
              </div>
            </div>
            <span
              className={`w-fit rounded-full px-3.5 py-1 text-xs font-semibold ${
                employee.status === 'Active'
                  ? 'bg-emerald-400/20 text-emerald-100'
                  : 'bg-[var(--color-terracotta)]/30 text-orange-100'
              }`}
            >
              {employee.status}
            </span>
          </div>
        </div>

        <div className="grid gap-4 p-8 sm:grid-cols-2">
          {[
            ['Employee Code', employee.employeeCode],
            ['Email', employee.email],
            ['Phone', employee.phone || '—'],
            ['Gender', employee.gender || '—'],
            ['Department', employee.departmentName],
            ['Designation', employee.designation],
            ['Salary', `₹ ${Number(employee.salary).toLocaleString('en-IN')}`],
            ['Date of Joining', new Date(employee.dateOfJoining).toLocaleDateString()],
            [
              'Date of Birth',
              employee.dateOfBirth ? new Date(employee.dateOfBirth).toLocaleDateString() : '—',
            ],
            ['Address', employee.address || '—'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-[var(--color-canvas)]/70 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                {label}
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--color-ink)]">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}