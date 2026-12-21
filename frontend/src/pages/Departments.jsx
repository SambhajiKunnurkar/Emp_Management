import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function Departments() {
  const { isAdmin } = useAuth();
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [departmentName, setDepartmentName] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadDepartments = async () => {
    try {
      const { data } = await api.get('/departments');
      setDepartments(data);
    } catch {
      toast.error('Failed to load departments.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const resetForm = () => {
    setDepartmentName('');
    setDescription('');
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingId) {
        await api.put(`/departments/${editingId}`, { departmentName, description });
        toast.success('Department updated');
      } else {
        await api.post('/departments', { departmentName, description });
        toast.success('Department created');
      }
      resetForm();
      loadDepartments();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (dept) => {
    setEditingId(dept.departmentId);
    setDepartmentName(dept.departmentName);
    setDescription(dept.description || '');
  };

  const handleDelete = async (dept) => {
    if (!window.confirm(`Delete "${dept.departmentName}"?`)) return;
    try {
      await api.delete(`/departments/${dept.departmentId}`);
      toast.success('Department deleted');
      loadDepartments();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete department.');
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="animate-fade-up mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-terracotta)]">
            Organization
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--color-ink)]">
            Departments
          </h1>
        </div>
        <p className="text-sm text-[var(--color-muted)]">
          {departments.length} active unit{departments.length === 1 ? '' : 's'}
        </p>
      </div>

      <div className={`grid gap-6 ${isAdmin ? 'lg:grid-cols-3' : 'grid-cols-1'}`}>
        {isAdmin && (
          <form
            onSubmit={handleSubmit}
            className="animate-fade-up h-fit rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6"
          >
            <h2 className="text-base font-bold text-[var(--color-ink)]">
              {editingId ? 'Edit Department' : 'New Department'}
            </h2>
            <p className="mt-1 text-xs text-[var(--color-muted)]">
              Organize employees into clear functional groups.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={departmentName}
                  onChange={(e) => setDepartmentName(e.target.value)}
                  placeholder="Engineering"
                  className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-forest)] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Core product engineering and platform systems"
                  className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-forest)] focus:bg-white"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 rounded-full bg-[var(--color-forest)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-forest-light)] disabled:opacity-60"
                >
                  {submitting ? 'Saving...' : editingId ? 'Update' : 'Create Department'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-full border border-[var(--color-border-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-canvas)]"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </form>
        )}

        <div className={`animate-fade-up grid gap-4 sm:grid-cols-2 ${isAdmin ? 'lg:col-span-2' : 'lg:grid-cols-3'}`}>
          {loading ? (
            [1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-36 animate-pulse rounded-2xl border border-[var(--color-border-subtle)] bg-white"
              />
            ))
          ) : departments.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed border-[var(--color-border-subtle)] bg-white p-12 text-center">
              <p className="text-sm text-[var(--color-muted)]">No departments found yet.</p>
            </div>
          ) : (
            departments.map((dept) => (
              <div
                key={dept.departmentId}
                className="flex flex-col justify-between rounded-2xl border border-[var(--color-border-subtle)] bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-bold text-[var(--color-ink)]">
                      {dept.departmentName}
                    </h3>
                    <span className="shrink-0 rounded-full bg-[var(--color-sage)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-forest)]">
                      {dept.employeeCount} {dept.employeeCount === 1 ? 'member' : 'members'}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[var(--color-muted)]">
                    {dept.description || 'No description provided.'}
                  </p>
                </div>

                {isAdmin && (
                  <div className="mt-5 flex items-center gap-3 border-t border-[var(--color-border-subtle)] pt-3">
                    <button
                      onClick={() => handleEdit(dept)}
                      className="text-xs font-semibold text-[var(--color-forest)] hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(dept)}
                      className="text-xs font-semibold text-rose-600 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}