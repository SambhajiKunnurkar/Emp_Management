import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function EmployeeList() {
  const { isAdmin } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [status, setStatus] = useState('');
  const [sortBy, setSortBy] = useState('firstName');
  const [sortOrder, setSortOrder] = useState('asc');
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const pageSize = 8;

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const { data } = await api.get('/departments');
        setDepartments(data);
      } catch {
        toast.error('Failed to load departments.');
      }
    };
    fetchDepartments();
  }, []);

  const loadEmployees = async () => {
    setLoading(true);
    try {
      const params = {
        pageNumber,
        pageSize,
        sortBy,
        sortOrder,
      };
      if (search.trim()) params.search = search.trim();
      if (departmentId) params.departmentId = departmentId;
      if (status) params.status = status;

      const { data } = await api.get('/employees', { params });
      setEmployees(data.items);
      setTotalCount(data.totalCount);
      setTotalPages(Math.max(data.totalPages, 1));
    } catch {
      toast.error('Failed to load employees.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, [departmentId, status, sortBy, sortOrder, pageNumber]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPageNumber(1);
    loadEmployees();
  };

  const handleToggleStatus = async (emp) => {
    const nextStatus = emp.status === 'Active' ? 'Inactive' : 'Active';
    try {
      await api.patch(`/employees/${emp.employeeId}/status`, { status: nextStatus }); toast.success(`Marked ${emp.firstName} as ${nextStatus}`); loadEmployees(); } catch (err) { toast.error(err.response?.data?.message \vert{}\vert{} 'Could not update status.'); } };  const handleDelete = async (emp) => { if (!window.confirm(`Delete ${emp.firstName} ${emp.lastName} (${emp.employeeCode})?`)) return;
    try {
      await api.delete(`/employees/${emp.employeeId}`); toast.success('Employee deleted'); loadEmployees(); } catch (err) { toast.error(err.response?.data?.message \vert{}\vert{} 'Could not delete employee.'); } };  return ( <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"> <div className="animate-fade-up mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"> <div> <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-terracotta)]"> Directory </p> <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--color-ink)]"> Employees </h1> <p className="mt-1 text-sm text-[var(--color-muted)]"> {totalCount} record{totalCount === 1 ? '' : 's'} matching your current filters </p> </div>  {isAdmin && ( <Link to="/employees/add" className="inline-flex items-center justify-center rounded-full bg-[var(--color-forest)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-forest-light)]" > + Add Employee </Link> )} </div>  <div className="animate-fade-up mb-6 grid gap-3 rounded-2xl border border-[var(--color-border-subtle)] bg-white p-4 md:grid-cols-12"> <form onSubmit={handleSearchSubmit} className="flex gap-2 md:col-span-4"> <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, code, email..." className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/60 px-3.5 py-2 text-sm outline-none focus:border-[var(--color-forest)] focus:bg-white" /> <button type="submit" className="rounded-xl bg-[var(--color-forest)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--color-forest-light)]" > Search </button> </form>  <select value={departmentId} onChange={(e) => { setDepartmentId(e.target.value); setPageNumber(1); }} className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/60 px-3 py-2 text-sm outline-none focus:border-[var(--color-forest)] md:col-span-3" > <option value="">All Departments</option> {departments.map((d) => ( <option key={d.departmentId} value={d.departmentId}> {d.departmentName} </option> ))} </select>  <select value={status} onChange={(e) => { setStatus(e.target.value); setPageNumber(1); }} className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/60 px-3 py-2 text-sm outline-none focus:border-[var(--color-forest)] md:col-span-2" > <option value="">All Status</option> <option value="Active">Active</option> <option value="Inactive">Inactive</option> </select>  <div className="flex gap-2 md:col-span-3"> <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/60 px-3 py-2 text-sm outline-none focus:border-[var(--color-forest)]" > <option value="firstName">Sort: Name</option> <option value="email">Sort: Email</option> <option value="salary">Sort: Salary</option> <option value="dateofjoining">Sort: Joining Date</option> <option value="status">Sort: Status</option> </select> <button type="button" onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')} className="rounded-xl border border-[var(--color-border-subtle)] px-3 py-2 text-xs font-semibold uppercase text-[var(--color-ink)] hover:bg-[var(--color-canvas)]" > {sortOrder} </button> </div> </div>  <div className="animate-fade-up overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-white"> <div className="overflow-x-auto"> <table className="w-full text-left text-sm"> <thead className="border-b border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/60 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]"> <tr> <th className="px-5 py-3.5">Employee</th> <th className="px-5 py-3.5">Code</th> <th className="px-5 py-3.5">Department</th> <th className="px-5 py-3.5">Designation</th> <th className="px-5 py-3.5">Status</th> <th className="px-5 py-3.5 text-right">Actions</th> </tr> </thead> <tbody className="divide-y divide-[var(--color-border-subtle)]"> {loading ? ( <tr> <td colSpan={6} className="px-5 py-10 text-center text-[var(--color-muted)]"> Loading employees... </td> </tr> ) : employees.length === 0 ? ( <tr> <td colSpan={6} className="px-5 py-12 text-center text-[var(--color-muted)]"> No employees found. Try adjusting your search or filters. </td> </tr> ) : ( employees.map((emp) => ( <tr key={emp.employeeId} className="transition hover:bg-[var(--color-canvas)]/40"> <td className="px-5 py-4"> <Link to={`/employees/${emp.employeeId}`}
                        className="font-semibold text-[var(--color-ink)] hover:text-[var(--color-forest)] hover:underline"
                      >
                        {emp.firstName} {emp.lastName}
                      </Link>
                      <p className="text-xs text-[var(--color-muted)]">{emp.email}</p>
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-[var(--color-muted)]">
                      {emp.employeeCode}
                    </td>
                    <td className="px-5 py-4 text-[var(--color-ink)]">{emp.departmentName}</td>
                    <td className="px-5 py-4 text-[var(--color-muted)]">{emp.designation}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          emp.status === 'Active'
                            ? 'bg-[var(--color-sage)] text-[var(--color-forest)]'
                            : 'bg-amber-50 text-[var(--color-terracotta)]'
                        }`}
                      >
                        {emp.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2.5">
                        <Link
                          to={`/employees/${emp.employeeId}`} className="text-xs font-semibold text-[var(--color-ink)] hover:underline" > View </Link> {isAdmin && ( <> <Link to={`/employees/edit/${emp.employeeId}`}
                              className="text-xs font-semibold text-[var(--color-forest)] hover:underline"
                            >
                              Edit
                            </Link>
                            <button
                              onClick={() => handleToggleStatus(emp)}
                              className="text-xs font-semibold text-[var(--color-terracotta)] hover:underline"
                            >
                              {emp.status === 'Active' ? 'Deactivate' : 'Activate'}
                            </button>
                            <button
                              onClick={() => handleDelete(emp)}
                              className="text-xs font-semibold text-rose-600 hover:underline"
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--color-border-subtle)] px-5 py-3.5 text-sm">
          <p className="text-xs text-[var(--color-muted)]">
            Page {pageNumber} of {totalPages}
          </p>
          <div className="flex gap-2">
            <button
              disabled={pageNumber <= 1}
              onClick={() => setPageNumber((p) => p - 1)}
              className="rounded-full border border-[var(--color-border-subtle)] px-3.5 py-1 text-xs font-semibold text-[var(--color-ink)] hover:bg-[var(--color-canvas)] disabled:opacity-40"
            >
              Previous
            </button>
            <button
              disabled={pageNumber >= totalPages}
              onClick={() => setPageNumber((p) => p + 1)}
              className="rounded-full border border-[var(--color-border-subtle)] px-3.5 py-1 text-xs font-semibold text-[var(--color-ink)] hover:bg-[var(--color-canvas)] disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}