using AutoMapper;
using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Models;
using EmployeeManagement.API.Repositories;

namespace EmployeeManagement.API.Services;

public class DepartmentService : IDepartmentService
{
    private readonly IDepartmentRepository _repository;
    private readonly IMapper _mapper;

    public DepartmentService(IDepartmentRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<IEnumerable<DepartmentDto>> GetAllAsync()
    {
        var departments = await _repository.GetAllAsync();
        return _mapper.Map<IEnumerable<DepartmentDto>>(departments);
    }

    public async Task<DepartmentDto> GetByIdAsync(int id)
    {
        var department = await _repository.GetByIdAsync(id)
            ?? throw new KeyNotFoundException($"Department with ID {id} not found.");
        return _mapper.Map<DepartmentDto>(department);
    }

    public async Task<DepartmentDto> CreateAsync(CreateDepartmentDto dto)
    {
        if (await _repository.ExistsAsync(dto.DepartmentName))
        {
            throw new InvalidOperationException("Department name already exists.");
        }

        var department = _mapper.Map<Department>(dto);
        var created = await _repository.AddAsync(department);
        return _mapper.Map<DepartmentDto>(created);
    }

    public async Task<DepartmentDto> UpdateAsync(int id, UpdateDepartmentDto dto)
    {
        var department = await _repository.GetByIdAsync(id)
            ?? throw new KeyNotFoundException($"Department with ID {id} not found.");

        if (await _repository.ExistsAsync(dto.DepartmentName, excludeId: id))
        {
            throw new InvalidOperationException("Another department with this name already exists.");
        }

        _mapper.Map(dto, department);
        await _repository.UpdateAsync(department);
        return _mapper.Map<DepartmentDto>(department);
    }

    public async Task DeleteAsync(int id)
    {
        var department = await _repository.GetByIdAsync(id)
            ?? throw new KeyNotFoundException($"Department with ID {id} not found.");

        if (await _repository.HasEmployeesAsync(id))
        {
            throw new InvalidOperationException("Cannot delete a department that still has employees assigned to it.");
        }

        await _repository.DeleteAsync(department);
    }
}