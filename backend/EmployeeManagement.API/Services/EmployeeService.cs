using AutoMapper;
using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Models;
using EmployeeManagement.API.Repositories;

namespace EmployeeManagement.API.Services;

public class EmployeeService : IEmployeeService
{
    private readonly IEmployeeRepository _employeeRepository;
    private readonly IDepartmentRepository _departmentRepository;
    private readonly IMapper _mapper;

    public EmployeeService(
        IEmployeeRepository employeeRepository,
        IDepartmentRepository departmentRepository,
        IMapper mapper)
    {
        _employeeRepository = employeeRepository;
        _departmentRepository = departmentRepository;
        _mapper = mapper;
    }

    public async Task<PagedResultDto<EmployeeDto>> GetAllAsync(
        string? search,
        int? departmentId,
        string? status,
        string? sortBy,
        string? sortOrder,
        int pageNumber,
        int pageSize)
    {
        pageNumber = pageNumber < 1 ? 1 : pageNumber;
        pageSize = pageSize < 1 ? 10 : Math.Min(pageSize, 100);

        var (items, totalCount) = await _employeeRepository.GetAllAsync(
            search, departmentId, status, sortBy, sortOrder, pageNumber, pageSize);

        return new PagedResultDto<EmployeeDto>
        {
            Items = _mapper.Map<IEnumerable<EmployeeDto>>(items),
            TotalCount = totalCount,
            PageNumber = pageNumber,
            PageSize = pageSize
        };
    }

    public async Task<EmployeeDto> GetByIdAsync(int id)
    {
        var employee = await _employeeRepository.GetByIdAsync(id)
            ?? throw new KeyNotFoundException($"Employee with ID {id} not found.");
        return _mapper.Map<EmployeeDto>(employee);
    }

    public async Task<EmployeeDto> CreateAsync(CreateEmployeeDto dto)
    {
        if (await _departmentRepository.GetByIdAsync(dto.DepartmentId) == null)
        {
            throw new KeyNotFoundException($"Department with ID {dto.DepartmentId} not found.");
        }

        if (await _employeeRepository.EmailOrCodeExistsAsync(dto.Email, dto.EmployeeCode))
        {
            throw new InvalidOperationException("An employee with this email or employee code already exists.");
        }

        var employee = _mapper.Map<Employee>(dto);
        employee.Status = "Active";
        employee.CreatedAt = DateTime.UtcNow;
        employee.UpdatedAt = DateTime.UtcNow;

        var created = await _employeeRepository.AddAsync(employee);
        return _mapper.Map<EmployeeDto>(created);
    }

    public async Task<EmployeeDto> UpdateAsync(int id, UpdateEmployeeDto dto)
    {
        var employee = await _employeeRepository.GetByIdAsync(id)
            ?? throw new KeyNotFoundException($"Employee with ID {id} not found.");

        if (await _departmentRepository.GetByIdAsync(dto.DepartmentId) == null)
        {
            throw new KeyNotFoundException($"Department with ID {dto.DepartmentId} not found.");
        }

        if (await _employeeRepository.EmailOrCodeExistsAsync(dto.Email, dto.EmployeeCode, excludeId: id))
        {
            throw new InvalidOperationException("Another employee with this email or employee code already exists.");
        }

        _mapper.Map(dto, employee);
        employee.Status = dto.Status.Equals("Inactive", StringComparison.OrdinalIgnoreCase) ? "Inactive" : "Active";
        await _employeeRepository.UpdateAsync(employee);

        var updated = await _employeeRepository.GetByIdAsync(id);
        return _mapper.Map<EmployeeDto>(updated!);
    }

    public async Task<EmployeeDto> UpdateStatusAsync(int id, string status)
    {
        var employee = await _employeeRepository.GetByIdAsync(id)
            ?? throw new KeyNotFoundException($"Employee with ID {id} not found.");

        if (!status.Equals("Active", StringComparison.OrdinalIgnoreCase) &&
            !status.Equals("Inactive", StringComparison.OrdinalIgnoreCase))
        {
            throw new ArgumentException("Status must be either 'Active' or 'Inactive'.");
        }

        employee.Status = status.Equals("Inactive", StringComparison.OrdinalIgnoreCase) ? "Inactive" : "Active";
        await _employeeRepository.UpdateAsync(employee);
        return _mapper.Map<EmployeeDto>(employee);
    }

    public async Task DeleteAsync(int id)
    {
        var employee = await _employeeRepository.GetByIdAsync(id)
            ?? throw new KeyNotFoundException($"Employee with ID {id} not found.");
        await _employeeRepository.DeleteAsync(employee);
    }
}