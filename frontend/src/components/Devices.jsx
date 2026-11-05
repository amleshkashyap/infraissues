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

function Devices() {
    const [devices, setDevices] = useState([]);
    const [page, setPage] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [createLoading, setCreateLoading] = useState(false);
    const accountId = localStorage.getItem("accountId");

    const [newDevice, setNewDevice] = useState({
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

    const fetchDevices = async (pageNumber) => {
        try {
            setLoading(true);
            setError(null);

            const response = await apiFetch(`/api/v1/accounts/${accountId}/devices`);
            if (!response.ok) {
                throw new Error("Failed to fetch devices.");
            }

            let result = await response.json();
            result = result.data;
            setDevices(result);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const createDevice = async (device) => {
        const token = localStorage.getItem("jwt");
        const response = await fetch(
            `/api/v1/accounts/${accountId}/devices`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify(device),
            }
        );
        if (!response.ok) {
            throw new Error("Failed to create device.");
        }
        return response.json();
    };

    useEffect(() => {
        fetchDevices(page);
    }, [page, accountId]);

    const handlePrevious = () => {
        if (page > 0) {
            setPage((currentPage) => currentPage - 1);
        }
    };

    const handleNext = () => {
        if (devices.length === PAGE_SIZE) {
            setPage((currentPage) => currentPage + 1);
        }
    };

    const openCreateModal = () => {
        setNewDevice({
            name: ""
        });

        setShowCreateModal(true);
    };

    const closeCreateModal = () => {
        if (!createLoading) {
            setShowCreateModal(false);
        }
    };

    const handleCreateDevice = async (event) => {
        event.preventDefault();

        if (!newDevice.name.trim()) {
            return;
        }

        try {
            setCreateLoading(true);
            setError(null);

            await createDevice({
                name: newDevice.name.trim(),
                floor: newDevice.floor,
                description: newDevice.description,
                categoryId: newDevice.categoryId,
                buildingId: newDevice.buildingId,
            });

            setShowCreateModal(false);

            // Reload first page so newly-created employee can be seen.
            setPage(0);
            await fetchDevices(0);
        } catch (err) {
            setError(err.message);
        } finally {
            setCreateLoading(false);
        }
    };

    const handleDeviceFieldChange = (event) => {
        const {name, value} = event.target;

        setNewDevice((current) => ({
            ...current,
            [name]: value,
        }));
    };

    return (
        <div className="employees-page">

            {/* Always visible */}
            <div className="page-header">
                <h1>Devices</h1>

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
            ) : devices.length === 0 ? (
                <div className="empty">
                    No devices found.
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
                                        <StyledTableCell align="right">Description</StyledTableCell>
                                        <StyledTableCell align="right">Category</StyledTableCell>
                                        <StyledTableCell align="right">Building</StyledTableCell>
                                        <StyledTableCell align="right">Floor</StyledTableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {devices.map((device, index) => (
                                        <StyledTableRow key={page * PAGE_SIZE + index + 1}>
                                            <StyledTableCell component="th" scope="row">
                                                {page * PAGE_SIZE + index + 1}
                                            </StyledTableCell>
                                            <StyledTableCell align="right">{device._id}</StyledTableCell>
                                            <StyledTableCell align="right">{device.name}</StyledTableCell>
                                            <StyledTableCell align="right">{device.description}</StyledTableCell>
                                            <StyledTableCell align="right">{device.category.name}</StyledTableCell>
                                            <StyledTableCell align="right">{device.building.name}</StyledTableCell>
                                            <StyledTableCell align="right">{device.floor}</StyledTableCell>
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
                            disabled={devices.length < PAGE_SIZE}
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
                            <h2>Create Device</h2>

                            <button
                                type="button"
                                className="modal-close"
                                onClick={closeCreateModal}
                                disabled={createLoading}
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleCreateDevice}>

                            <div className="form-group">
                                <label htmlFor="name">
                                    Name *
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={newDevice.name}
                                    onChange={handleDeviceFieldChange}
                                    required
                                    disabled={createLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="floor">
                                    Floor Number *
                                </label>
                                <input
                                    id="floor"
                                    name="floor"
                                    type="number"
                                    min="1"
                                    step="1"
                                    value={newDevice.floor}
                                    onChange={handleDeviceFieldChange}
                                    required
                                    disabled={createLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="description">
                                    Description *
                                </label>
                                <input
                                    id="description"
                                    name="description"
                                    type="text"
                                    value={newDevice.description}
                                    onChange={handleDeviceFieldChange}
                                    required
                                    disabled={createLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="categoryId">
                                    CategoryID *
                                </label>
                                <input
                                    id="categoryId"
                                    name="categoryId"
                                    type="text"
                                    value={newDevice.categoryId}
                                    onChange={handleDeviceFieldChange}
                                    required
                                    disabled={createLoading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="buildingId">
                                    BuildingID *
                                </label>
                                <input
                                    id="buildingId"
                                    name="buildingId"
                                    type="text"
                                    value={newDevice.buildingId}
                                    onChange={handleDeviceFieldChange}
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

export default Devices;