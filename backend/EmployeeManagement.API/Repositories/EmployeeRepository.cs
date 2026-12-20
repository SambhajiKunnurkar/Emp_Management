using EmployeeManagement.API.Data;
using EmployeeManagement.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagement.API.Repositories;

public class EmployeeRepository : IEmployeeRepository
{
    private readonly ApplicationDbContext _context;

    public EmployeeRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<(IEnumerable<Employee> Items, int TotalCount)> GetAllAsync(
        string? search,
        int? departmentId,
        string? status,
        string? sortBy,
        string? sortOrder,
        int pageNumber,
        int pageSize)
    {
        var query = _context.Employees.Include(e => e.Department).AsQueryable();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim().ToLower();
            query = query.Where(e =>
                e.FirstName.ToLower().Contains(term) ||
                e.LastName.ToLower().Contains(term) ||
                e.Email.ToLower().Contains(term) ||
                e.EmployeeCode.ToLower().Contains(term) ||
                e.Designation.ToLower().Contains(term));
        }

        if (departmentId.HasValue)
        {
            query = query.Where(e => e.DepartmentId == departmentId.Value);
        }

        if (!string.IsNullOrWhiteSpace(status))
        {
            var normalizedStatus = status.Trim().ToLower();
            query = query.Where(e => e.Status.ToLower() == normalizedStatus);
        }

        var isDescending = string.Equals(sortOrder, "desc", StringComparison.OrdinalIgnoreCase);
        query = (sortBy?.ToLower()) switch
        {
            "salary" => isDescending ? query.OrderByDescending(e => e.Salary) : query.OrderBy(e => e.Salary),
            "dateofjoining" => isDescending ? query.OrderByDescending(e => e.DateOfJoining) : query.OrderBy(e => e.DateOfJoining),
            "email" => isDescending ? query.OrderByDescending(e => e.Email) : query.OrderBy(e => e.Email),
            "status" => isDescending ? query.OrderByDescending(e => e.Status) : query.OrderBy(e => e.Status),
            _ => isDescending ? query.OrderByDescending(e => e.FirstName) : query.OrderBy(e => e.FirstName)
        };

        var totalCount = await query.CountAsync();
        var items = await query
            .Skip((pageNumber - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return (items, totalCount);
    }

    public async Task<Employee?> GetByIdAsync(int id)
    {
        return await _context.Employees
            .Include(e => e.Department)
            .FirstOrDefaultAsync(e => e.EmployeeId == id);
    }

    public async Task<Employee> AddAsync(Employee employee)
    {
        _context.Employees.Add(employee);
        await _context.SaveChangesAsync();
        return (await GetByIdAsync(employee.EmployeeId))!;
    }

    public async Task UpdateAsync(Employee employee)
    {
        employee.UpdatedAt = DateTime.UtcNow;
        _context.Employees.Update(employee);
        await _context.SaveChangesAsync();
    }

    public async Task DeleteAsync(Employee employee)
    {
        _context.Employees.Remove(employee);
        await _context.SaveChangesAsync();
    }

    public async Task<bool> EmailOrCodeExistsAsync(string email, string employeeCode, int? excludeId = null)
    {
        var eMail = email.Trim().ToLower();
        var code = employeeCode.Trim().ToLower();
        return await _context.Employees.AnyAsync(e =>
            (e.Email.ToLower() == eMail || e.EmployeeCode.ToLower() == code) &&
            (!excludeId.HasValue || e.EmployeeId != excludeId.Value));
    }
}