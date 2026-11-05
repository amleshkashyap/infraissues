import {useEffect, useState} from "react";
import {Link} from "react-router-dom";
import {apiFetch} from "../api/Client";
import {Button, Tooltip} from "@mui/material";
import {styled} from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, {tableCellClasses} from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

const PAGE_SIZE = 10;

function Accounts() {
    const [accounts, setAccounts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(0);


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

    const fetchAccounts = async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await apiFetch("/api/v1/accounts");

            if (!response.ok) {
                throw new Error("Failed to fetch accounts");
            }

            let result = await response.json();
            result = result.data;

            // Expected:
            // [
            //   { id: 101, name: "Account One" },
            //   { id: 102, name: "Account Two" }
            // ]

            setAccounts(result);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const createAccount = async (accountName) => {
        const token = localStorage.getItem("jwt");
        const response = await fetch(
            `/api/v1/accounts`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify({
                    name: accountName,
                }),
            }
        );

        if (!response.ok) {
            throw new Error("Failed to create department");
        }

        return response.json();
    };

    const handleCreate = async () => {
        const accountName = window.prompt(
            "Enter account name:"
        );

        if (!accountName) {
            return;
        }

        try {
            await createAccount(accountName);

            await fetchAccounts(page);
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        fetchAccounts();
    }, []);

    return (
        <div className="accounts-page">
            <div className="page-header">
                <h1>Accounts</h1>

                <Button variant="contained" size="small" onClick={handleCreate}>
                    Create
                </Button>
            </div>

            {loading && (
                <div className="loading">
                    Loading...
                </div>
            )}

            {error && (
                <div className="error">
                    {error}
                </div>
            )}

            {!loading && !error && (
                <div className="account-list">
                    {accounts.length === 0 ? (
                        <div className="empty">
                            No accounts found.
                        </div>
                    ) : (
                        <>
                            <TableContainer component={Paper}>
                                <Table sx={{minWidth: 700}} aria-label="customized table">
                                    <TableHead>
                                        <TableRow>
                                            <StyledTableCell>S.No.</StyledTableCell>
                                            <StyledTableCell align="right">ID</StyledTableCell>
                                            <StyledTableCell align="right">Name</StyledTableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {accounts.map((account, index) => (
                                            <StyledTableRow key={page * PAGE_SIZE + index + 1}>
                                                <StyledTableCell component="th" scope="row">
                                                    {page * PAGE_SIZE + index + 1}
                                                </StyledTableCell>
                                                <StyledTableCell align="right">{account._id}</StyledTableCell>
                                                <StyledTableCell align="right"><Link to={`/accounts/${account._id}`}
                                                                                     className="user-link">
                                                    {account.name}
                                                </Link></StyledTableCell>
                                            </StyledTableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                            <div className="pagination">
                                <button type="button" onClick={handlePrevious} disabled={page === 0}>
                                    Previous
                                </button>

                                <span>
                                Page {page + 1}
                            </span>

                                <button type="button" onClick={handleNext} disabled={accounts.length < PAGE_SIZE}>
                                    Next
                                </button>
                            </div>
                        </>
                    )}
                </div>
            )}
        </div>
    );
}

export default Accounts;