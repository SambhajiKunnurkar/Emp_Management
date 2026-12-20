using EmployeeManagement.API.DTOs;

namespace EmployeeManagement.API.Services;

public interface IEmployeeService
{
    Task<PagedResultDto<EmployeeDto>> GetAllAsync(
        string? search,
        int? departmentId,
        string? status,
        string? sortBy,
        string? sortOrder,
        int pageNumber,
        int pageSize);
    Task<EmployeeDto> GetByIdAsync(int id);
    Task<EmployeeDto> CreateAsync(CreateEmployeeDto dto);
    Task<EmployeeDto> UpdateAsync(int id, UpdateEmployeeDto dto);
    Task<EmployeeDto> UpdateStatusAsync(int id, string status);
    Task DeleteAsync(int id);
}