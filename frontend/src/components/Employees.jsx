import {useEffect, useState} from "react";
import {apiFetch} from "../api/Client";
import {Link} from "react-router-dom";
import {styled} from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, {tableCellClasses} from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import {Button, Tooltip} from "@mui/material";

const PAGE_SIZE = 10;

function Employees() {
    const [employees, setEmployees] = useState([]);
    const [page, setPage] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [createLoading, setCreateLoading] = useState(false);
    const accountId = localStorage.getItem("accountId");

    const [newEmployee, setNewEmployee] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        roleName: "ROLE_EMPLOYEE",
    });


    const StyledTableCell = styled(TableCell)(({theme}) => ({
        [`&.${tableCellClasses.head}`]: {
            backgroundColor: theme.palette.common.black,
            color: theme.palette.common.white,
        },
        [`&.${tableCellClasses.body}`]: {
            fontSize: 14,
        },
    }));

    const StyledTableRow = styled(TableRow)(({theme}) => ({
        '&:nth-of-type(odd)': {
            backgroundColor: theme.palette.action.hover,
        },
        // hide last border
        '&:last-child td, &:last-child th': {
            border: 0,
        },
    }));

    const fetchEmployees = async (pageNumber) => {
        try {
            setLoading(true);
            setError(null);

            const response = await apiFetch(`/api/v1/accounts/${accountId}/users`);
            if (!response.ok) {
                throw new Error("Failed to fetch employees");
            }

            let result = await response.json();
            result = result.data;

            setEmployees(result);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const createEmployee = async (employee) => {
        const token = localStorage.getItem("jwt");
        const response = await fetch(
            `/api/v1/accounts/${accountId}/users`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify(employee),
            }
        );

        if (!response.ok) {
            throw new Error("Failed to create employee");
        }

        return response.json();
    };

    useEffect(() => {
        fetchEmployees(page);
    }, [page, accountId]);

    const handlePrevious = () => {
        if (page > 0) {
            setPage((currentPage) => currentPage - 1);
        }
    };

    const handleNext = () => {
        if (employees.length === PAGE_SIZE) {
            setPage((currentPage) => currentPage + 1);
        }
    };

    const openCreateModal = () => {
        setNewEmployee({
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            roleName: "ROLE_EMPLOYEE",
        });

        setShowCreateModal(true);
    };

    const closeCreateModal = () => {
        if (!createLoading) {
            setShowCreateModal(false);
        }
    };

    const handleCreateEmployee = async (event) => {
        event.preventDefault();

        if (
            !newEmployee.firstName.trim() ||
            !newEmployee.lastName.trim() ||
            !newEmployee.email.trim() ||
            !newEmployee.password
        ) {
            return;
        }

        try {
            setCreateLoading(true);
            setError(null);

            await createEmployee({
                firstName: newEmployee.firstName.trim(),
                lastName: newEmployee.lastName.trim(),
                email: newEmployee.email.trim(),
                password: newEmployee.password,
                roleName: newEmployee.roleName,
            });

            setShowCreateModal(false);

            // Reload first page so newly-created employee can be seen.
            setPage(0);
            await fetchEmployees(0);
        } catch (err) {
            setError(err.message);
        } finally {
            setCreateLoading(false);
        }
    };

    const handleEmployeeFieldChange = (event) => {
        const {name, value} = event.target;

        setNewEmployee((current) => ({
            ...current,
            [name]: value,
        }));
    };

    return (
        <div className="employees-page">

            {/* Always visible */}
            <div className="page-header">
                <h1>Employees</h1>

                <Button variant="contained" size="small" onClick={openCreateModal}>
                    Create
                </Button>
            </div>

            {error && (
                <div className="error">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="loading">
                    Loading...
                </div>
            ) : employees.length === 0 ? (
                <div className="empty">
                    No employees found.
                </div>
            ) : (
                <>
                    <div className="employee-table-container">

                        <TableContainer component={Paper}>
                            <Table sx={{minWidth: 700}} aria-label="customized table">
                                <TableHead>
                                    <TableRow>
                                        <StyledTableCell>S.No.</StyledTableCell>
                                        <StyledTableCell align="right">ID</StyledTableCell>
                                        <StyledTableCell align="right">Name</StyledTableCell>
                                        <StyledTableCell align="right">Email</StyledTableCell>
                                        <StyledTableCell align="right">Username</StyledTableCell>
                                        <StyledTableCell align="right">Role</StyledTableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {employees.map((employee, index) => (
                                        <StyledTableRow key={page * PAGE_SIZE + index + 1}>
                                            <StyledTableCell component="th" scope="row">
                                                {page * PAGE_SIZE + index + 1}
                                            </StyledTableCell>
                                            <StyledTableCell align="right">{employee._id}</StyledTableCell>
                                            <StyledTableCell align="right">{employee.first_name}</StyledTableCell>
                                            <StyledTableCell align="right">{employee.email}</StyledTableCell>
                                            <StyledTableCell align="right">{employee.username}</StyledTableCell>
                                            <StyledTableCell align="right">{employee.role.name}</StyledTableCell>
                                        </StyledTableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </div>

                    <div className="pagination">
                        <button
                            type="button"
                            onClick={handlePrevious}
                            disabled={page === 0}
                        >
                            Previous
                        </button>

                        <span>
        Page {page + 1}
      </span>

                        <button
                            type="button"
                            onClick={handleNext}
                            disabled={employees.length < PAGE_SIZE}
                        >
                            Next
                        </button>
                    </div>
                </>
            )}
            {/* Create Employee Modal */}
            {showCreateModal && (
                <div
                    className="modal-overlay"
                    onMouseDown={closeCreateModal}
                >
                    <div
                        className="modal"
                        onMouseDown={(event) =>
                            event.stopPropagation()
                        }
                    >
                        <div className="modal-header">
                            <h2>Create Employee</h2>

                            <button
                                type="button"
                                className="modal-close"
                                onClick={closeCreateModal}
                                disabled={createLoading}
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleCreateEmployee}>

                            <div className="form-group">
                                <label htmlFor="firstName">
                                    First Name *
                                </label>

                                <input
                                    id="firstName"
                                    name="firstName"
                                    type="text"
                                    value={newEmployee.firstName}
                                    onChange={handleEmployeeFieldChange}
                                    required
                                    disabled={createLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="lastName">
                                    Last Name *
                                </label>

                                <input
                                    id="lastName"
                                    name="lastName"
                                    type="text"
                                    value={newEmployee.lastName}
                                    onChange={handleEmployeeFieldChange}
                                    required
                                    disabled={createLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">
                                    Email *
                                </label>

                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={newEmployee.email}
                                    onChange={handleEmployeeFieldChange}
                                    required
                                    disabled={createLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="password">
                                    Password *
                                </label>

                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={newEmployee.password}
                                    onChange={handleEmployeeFieldChange}
                                    required
                                    disabled={createLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="roleName">Role Name</label>
                                <select
                                    id="roleName"
                                    name="roleName"
                                    value={newEmployee.roleName}
                                    onChange={(e) =>
                                        setNewEmployee({ ...newEmployee, roleName: e.target.value })
                                    }
                                    required
                                >
                                    <option value="ROLE_EMPLOYEE">ROLE_EMPLOYEE</option>
                                    <option value="ROLE_ADMIN">ROLE_ADMIN</option>
                                </select>
                            </div>

                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="cancel-button"
                                    onClick={closeCreateModal}
                                    disabled={createLoading}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="create-button"
                                    disabled={createLoading}
                                >
                                    {createLoading
                                        ? "Creating..."
                                        : "Create"}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Employees;