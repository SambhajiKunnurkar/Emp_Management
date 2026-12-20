using EmployeeManagement.API.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DashboardController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public DashboardController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet("summary")]
    public async Task<IActionResult> GetSummary()
    {
        var totalEmployees = await _context.Employees.CountAsync();
        var activeEmployees = await _context.Employees.CountAsync(e => e.Status == "Active");
        var inactiveEmployees = await _context.Employees.CountAsync(e => e.Status == "Inactive");

        var byDepartment = await _context.Departments
            .Select(d => new
            {
                d.DepartmentId,
                d.DepartmentName,
                EmployeeCount = d.Employees.Count
            })
            .OrderByDescending(x => x.EmployeeCount)
            .ToListAsync();

        return Ok(new
        {
            totalEmployees,
            activeEmployees,
            inactiveEmployees,
            employeesByDepartment = byDepartment
        });
    }
}