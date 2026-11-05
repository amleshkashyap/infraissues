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

function Issues() {
    const [issues, setIssues] = useState([]);
    const [page, setPage] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [createLoading, setCreateLoading] = useState(false);
    const accountId = localStorage.getItem("accountId");

    const [newIssue, setNewIssue] = useState({
        name: ""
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

    const fetchIssues = async (pageNumber) => {
        try {
            setLoading(true);
            setError(null);

            const response = await apiFetch(`/api/v1/accounts/${accountId}/issues`);
            if (!response.ok) {
                throw new Error("Failed to fetch issues.");
            }

            let result = await response.json();
            result = result.data;
            setIssues(result);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const createIssue = async (issue) => {
        const token = localStorage.getItem("jwt");
        const response = await fetch(
            `/api/v1/accounts/${accountId}/issues`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify(issue),
            }
        );
        if (!response.ok) {
            throw new Error("Failed to create issue.");
        }
        return response.json();
    };

    useEffect(() => {
        fetchIssues(page);
    }, [page, accountId]);

    const handlePrevious = () => {
        if (page > 0) {
            setPage((currentPage) => currentPage - 1);
        }
    };

    const handleNext = () => {
        if (issues.length === PAGE_SIZE) {
            setPage((currentPage) => currentPage + 1);
        }
    };

    const openCreateModal = () => {
        setNewIssue({
            name: ""
        });

        setShowCreateModal(true);
    };

    const closeCreateModal = () => {
        if (!createLoading) {
            setShowCreateModal(false);
        }
    };

    const handleCreateIssue = async (event) => {
        event.preventDefault();

        if (!newIssue.heading.trim()) {
            return;
        }

        try {
            setCreateLoading(true);
            setError(null);

            await createIssue({
                heading: newIssue.heading,
                details: newIssue.details,
                deviceId: newIssue.deviceId
            });

            setShowCreateModal(false);

            // Reload first page so newly-created employee can be seen.
            setPage(0);
            await fetchIssues(0);
        } catch (err) {
            setError(err.message);
        } finally {
            setCreateLoading(false);
        }
    };

    const handleIssueFieldChange = (event) => {
        const {name, value} = event.target;

        setNewIssue((current) => ({
            ...current,
            [name]: value,
        }));
    };

    return (
        <div className="employees-page">

            {/* Always visible */}
            <div className="page-header">
                <h1>Issues</h1>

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
            ) : issues.length === 0 ? (
                <div className="empty">
                    No Issues found.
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
                                        <StyledTableCell align="right">Topic</StyledTableCell>
                                        <StyledTableCell align="right">Description</StyledTableCell>
                                        <StyledTableCell align="right">Device</StyledTableCell>
                                        <StyledTableCell align="right">Status</StyledTableCell>

                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {issues.map((issue, index) => (
                                        <StyledTableRow key={page * PAGE_SIZE + index + 1}>
                                            <StyledTableCell component="th" scope="row">
                                                {page * PAGE_SIZE + index + 1}
                                            </StyledTableCell>
                                            <StyledTableCell align="right">{issue._id}</StyledTableCell>
                                            <StyledTableCell align="right">{issue.heading}</StyledTableCell>
                                            <StyledTableCell align="right">{issue.details}</StyledTableCell>
                                            <StyledTableCell align="right">{issue.device.name}</StyledTableCell>
                                            <StyledTableCell align="right">{issue.status}</StyledTableCell>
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
                            disabled={issues.length < PAGE_SIZE}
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
                            <h2>Create Issue</h2>

                            <button
                                type="button"
                                className="modal-close"
                                onClick={closeCreateModal}
                                disabled={createLoading}
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleCreateIssue}>

                            <div className="form-group">
                                <label htmlFor="topic">
                                    Topic *
                                </label>
                                <input
                                    id="heading"
                                    name="heading"
                                    type="text"
                                    value={newIssue.heading}
                                    onChange={handleIssueFieldChange}
                                    required
                                    disabled={createLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="details">
                                    Details *
                                </label>
                                <input
                                    id="details"
                                    name="details"
                                    type="text"
                                    value={newIssue.details}
                                    onChange={handleIssueFieldChange}
                                    required
                                    disabled={createLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="deviceId">
                                    DeviceID *
                                </label>
                                <input
                                    id="deviceId"
                                    name="deviceId"
                                    type="text"
                                    value={newIssue.deviceId}
                                    onChange={handleIssueFieldChange}
                                    required
                                    disabled={createLoading}
                                />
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

export default Issues;