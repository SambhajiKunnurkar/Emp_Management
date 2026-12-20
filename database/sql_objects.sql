USE EmployeeManagementDB;
GO

-- =============================================
-- 1. SQL VIEWS (2 Views)
-- =============================================

-- View 1: Employees joined with Department names
CREATE OR ALTER VIEW EmployeeDepartmentView AS
SELECT
    e.EmployeeId,
    e.EmployeeCode,
    e.FirstName,
    e.LastName,
    e.Email,
    e.Phone,
    e.Gender,
    e.Designation,
    e.Salary,
    e.DateOfJoining,
    e.Status,
    d.DepartmentId,
    d.DepartmentName
FROM Employees e
INNER JOIN Departments d ON e.DepartmentId = d.DepartmentId;
GO

-- View 2: Department-wise Employee Count & Status Summary
CREATE OR ALTER VIEW DepartmentEmployeeSummaryView AS
SELECT
    d.DepartmentId,
    d.DepartmentName,
    COUNT(e.EmployeeId) AS TotalEmployees,
    SUM(CASE WHEN e.Status = 'Active' THEN 1 ELSE 0 END) AS ActiveEmployees,
    SUM(CASE WHEN e.Status = 'Inactive' THEN 1 ELSE 0 END) AS InactiveEmployees
FROM Departments d
LEFT JOIN Employees e ON d.DepartmentId = e.DepartmentId
GROUP BY d.DepartmentId, d.DepartmentName;
GO

-- =============================================
-- 2. SQL FUNCTIONS (2 Functions)
-- =============================================

-- Function 1: Get total number of employees in a department
CREATE OR ALTER FUNCTION fn_GetDepartmentEmployeeCount (@DepartmentId INT)
RETURNS INT
AS
BEGIN
    DECLARE @Count INT;
    SELECT @Count = COUNT(*) FROM Employees WHERE DepartmentId = @DepartmentId;
    RETURN ISNULL(@Count, 0);
END;
GO

-- Function 2: Get formatted full name of an employee
CREATE OR ALTER FUNCTION fn_GetEmployeeFullName (@EmployeeId INT)
RETURNS NVARCHAR(101)
AS
BEGIN
    DECLARE @FullName NVARCHAR(101);
    SELECT @FullName = FirstName + ' ' + LastName FROM Employees WHERE EmployeeId = @EmployeeId;
    RETURN ISNULL(@FullName, '');
END;
GO

-- =============================================
-- 3. STORED PROCEDURES (3 Stored Procedures)
-- =============================================

-- SP 1: Get all employees in a specific department
CREATE OR ALTER PROCEDURE sp_GetEmployeesByDepartment
    @DepartmentId INT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT * FROM EmployeeDepartmentView
    WHERE DepartmentId = @DepartmentId
    ORDER BY FirstName, LastName;
END;
GO

-- SP 2: Add a new employee
CREATE OR ALTER PROCEDURE sp_AddEmployee
    @EmployeeCode NVARCHAR(20),
    @FirstName NVARCHAR(50),
    @LastName NVARCHAR(50),
    @Email NVARCHAR(150),
    @Phone NVARCHAR(20) = NULL,
    @Gender NVARCHAR(15) = NULL,
    @DateOfBirth DATETIME2 = NULL,
    @DepartmentId INT,
    @Designation NVARCHAR(100),
    @Salary DECIMAL(18,2),
    @DateOfJoining DATETIME2,
    @Status NVARCHAR(20) = 'Active',
    @Address NVARCHAR(300) = NULL,
    @ProfileImage NVARCHAR(300) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO Employees (
        EmployeeCode, FirstName, LastName, Email, Phone, Gender,
        DateOfBirth, DepartmentId, Designation, Salary, DateOfJoining,
        Status, Address, ProfileImage, CreatedAt, UpdatedAt
    )
    VALUES (
        @EmployeeCode, @FirstName, @LastName, @Email, @Phone, @Gender,
        @DateOfBirth, @DepartmentId, @Designation, @Salary, @DateOfJoining,
        @Status, @Address, @ProfileImage, GETUTCDATE(), GETUTCDATE()
    );
    SELECT SCOPE_IDENTITY() AS NewEmployeeId;
END;
GO

-- SP 3: Update employee status (Active/Inactive)
CREATE OR ALTER PROCEDURE sp_UpdateEmployeeStatus
    @EmployeeId INT,
    @Status NVARCHAR(20)
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE Employees
    SET Status = @Status,
        UpdatedAt = GETUTCDATE()
    WHERE EmployeeId = @EmployeeId;
    SELECT @@ROWCOUNT AS RowsAffected;
END;
GO