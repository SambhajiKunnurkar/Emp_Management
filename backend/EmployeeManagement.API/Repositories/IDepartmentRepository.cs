using EmployeeManagement.API.Models;

namespace EmployeeManagement.API.Repositories;

public interface IDepartmentRepository
{
    Task<IEnumerable<Department>> GetAllAsync();
    Task<Department?> GetByIdAsync(int id);
    Task<Department> AddAsync(Department department);
    Task UpdateAsync(Department department);
    Task DeleteAsync(Department department);
    Task<bool> ExistsAsync(string departmentName, int? excludeId = null);
    Task<bool> HasEmployeesAsync(int departmentId);
}