import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/api';

const initialForm = {
  employeeCode: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  gender: 'Male',
  dateOfBirth: '',
  departmentId: '',
  designation: '',
  salary: '',
  dateOfJoining: new Date().toISOString().split('T')[0],
  status: 'Active',
  address: '',
  profileImage: '',
};

export default function EmployeeForm() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const deptRes = await api.get('/departments');
        setDepartments(deptRes.data);

        if (isEditMode) {
          const empRes = await api.get(`/employees/${id}`);
          const e = empRes.data;
          setForm({
            employeeCode: e.employeeCode || '',
            firstName: e.firstName || '',
            lastName: e.lastName || '',
            email: e.email || '',
            phone: e.phone || '',
            gender: e.gender || 'Male',
            dateOfBirth: e.dateOfBirth ? e.dateOfBirth.split('T')[0] : '',
            departmentId: String(e.departmentId),
            designation: e.designation || '',
            salary: String(e.salary),
            dateOfJoining: e.dateOfJoining ? e.dateOfJoining.split('T')[0] : '',
            status: e.status || 'Active',
            address: e.address || '',
            profileImage: e.profileImage || '',
          });
        } else if (deptRes.data.length > 0) {
          setForm((prev) => ({ ...prev, departmentId: String(deptRes.data[0].departmentId) }));
        }
      } catch {
        toast.error('Failed to load form data.');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        departmentId: Number(form.departmentId),
        salary: Number(form.salary),
        dateOfBirth: form.dateOfBirth || null,
        dateOfJoining: form.dateOfJoining || new Date().toISOString(),
      };

      if (isEditMode) {
        await api.put(`/employees/${id}`, payload);
        toast.success('Employee updated successfully');
      } else {
        await api.post('/employees', payload);
        toast.success('Employee added successfully');
      }
      navigate('/employees');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save employee.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center text-sm text-[var(--color-muted)]">
        Loading employee record...
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="animate-fade-up mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-terracotta)]">
            {isEditMode ? 'Update Record' : 'Onboarding'}
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--color-ink)]">
            {isEditMode ? 'Edit Employee' : 'Add Employee'}
          </h1>
        </div>
        <Link
          to="/employees"
          className="rounded-full border border-[var(--color-border-subtle)] bg-white px-4 py-2 text-xs font-semibold text-[var(--color-ink)] hover:bg-[var(--color-canvas)]"
        >
          ← Back
        </Link>
      </div>

      <form
        onSubmit={handleSubmit}
        className="animate-fade-up space-y-5 rounded-3xl border border-[var(--color-border-subtle)] bg-white p-6 sm:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Employee Code *
            </label>
            <input
              name="employeeCode"
              required
              value={form.employeeCode}
              onChange={handleChange}
              placeholder="EMP001"
              className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-forest)] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Department *
            </label>
            <select
              name="departmentId"
              required
              value={form.departmentId}
              onChange={handleChange}
              className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-forest)] focus:bg-white"
            >
              <option value="">Select department</option>
              {departments.map((d) => (
                <option key={d.departmentId} value={d.departmentId}>
                  {d.departmentName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              First Name *
            </label>
            <input
              name="firstName"
              required
              value={form.firstName}
              onChange={handleChange}
              placeholder="Aarav"
              className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-forest)] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Last Name *
            </label>
            <input
              name="lastName"
              required
              value={form.lastName}
              onChange={handleChange}
              placeholder="Sharma"
              className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-forest)] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Email *
            </label>
            <input
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="aarav@company.com"
              className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-forest)] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Phone
            </label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 9876543210"
              className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-forest)] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Designation *
            </label>
            <input
              name="designation"
              required
              value={form.designation}
              onChange={handleChange}
              placeholder="Software Engineer"
              className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-forest)] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Salary *
            </label>
            <input
              name="salary"
              type="number"
              min="0"
              step="0.01"
              required
              value={form.salary}
              onChange={handleChange}
              placeholder="650000"
              className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-forest)] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Gender
            </label>
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-forest)] focus:bg-white"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Date of Joining
            </label>
            <input
              name="dateOfJoining"
              type="date"
              value={form.dateOfJoining}
              onChange={handleChange}
              className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-forest)] focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Date of Birth
            </label>
            <input
              name="dateOfBirth"
              type="date"
              value={form.dateOfBirth}
              onChange={handleChange}
              className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-forest)] focus:bg-white"
            />
          </div>

          {isEditMode && (
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-forest)] focus:bg-white"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
            Address
          </label>
          <textarea
            name="address"
            rows={2}
            value={form.address}
            onChange={handleChange}
            placeholder="Street, City, State"
            className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[var(--color-forest)] focus:bg-white"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Link
            to="/employees"
            className="rounded-full border border-[var(--color-border-subtle)] px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-canvas)]"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-[var(--color-forest)] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-forest-light)] disabled:opacity-60"
          >
            {submitting ? 'Saving...' : isEditMode ? 'Update Employee' : 'Save Employee'}
          </button>
        </div>
      </form>
    </main>
  );
}