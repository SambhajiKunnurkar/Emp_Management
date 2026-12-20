using EmployeeManagement.API.Models;

namespace EmployeeManagement.API.Repositories;

public interface IEmployeeRepository
{
    Task<(IEnumerable<Employee> Items, int TotalCount)> GetAllAsync(
        string? search,
        int? departmentId,
        string? status,
        string? sortBy,
        string? sortOrder,
        int pageNumber,
        int pageSize);
    Task<Employee?> GetByIdAsync(int id);
    Task<Employee> AddAsync(Employee employee);
    Task UpdateAsync(Employee employee);
    Task DeleteAsync(Employee employee);
    Task<bool> EmailOrCodeExistsAsync(string email, string employeeCode, int? excludeId = null);
}