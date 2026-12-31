import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getUsers } from "../../action/userAction";
import { useNavigate } from "react-router-dom";

export default function Users() {
    const dispatch = useDispatch();
    const { users, loading, error } = useSelector((state) => state.user);
    const [search, setSearch] = useState("");
    const navigate = useNavigate();
    
    useEffect(() => {
        dispatch(getUsers());
    }, [dispatch]);

    const filteredUsers = useMemo(() => {
        const q = search.trim().toLowerCase();
        return users.filter((user) =>
            user.id?.toLowerCase().includes(q) ||
            user.username?.toLowerCase().includes(q) ||
            user.email?.toLowerCase().includes(q) ||
            user.phoneNumber?.toLowerCase().includes(q)
        );
    }, [users, search]);

    return (
        <>
            <div className="page-header">
                <div>
                    <h1 className="page-title">Users</h1>
                    <p className="page-subtitle">Manage and view registered users.</p>
                </div>
                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb mb-0">
                        <li className="breadcrumb-item">
                            <Link to="/" className="text-decoration-none text-muted-green">Home</Link>
                        </li>
                        <li className="breadcrumb-item text-muted-green">Management</li>
                        <li className="breadcrumb-item active text-main" aria-current="page">Users</li>
                    </ol>
                </nav>
            </div>

            <div className="table-card-custom">
                <div className="table-header-control">
                    <div className="table-search-box">
                        <i className="bi bi-search table-search-icon"></i>
                        <input type="text" className="table-search-input" placeholder="Search users..." 
                          value={search} onChange={(e) => setSearch(e.target.value)}/>
                    </div>
                    <div className="table-filter-group">
                        <button className="btn-table-action" type="button" onClick={() => navigate("/users/create")}>
                            <i className="bi bi-plus-lg"></i> Create User
                        </button>
                        <button className="btn-table-action" type="button" onClick={() => dispatch(getUsers())} disabled={loading}>
                            <i className="bi bi-arrow-clockwise"></i> Refresh
                        </button>
                    </div>
                </div>

                <div className="table-responsive">
                    <table className="table-custom">
                        <thead>
                            <tr>
                                <th>S.No</th>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Phone Number</th>
                                <th className="text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading && (
                                <tr>
                                    <td colSpan={5} className="text-center py-4">Loading users...</td>
                                </tr>
                            )}
                            {!loading && error && (
                                <tr>
                                    <td colSpan={5} className="text-center py-4 text-danger">
                                        {typeof error === "string" ? error : "Failed to load users."}
                                    </td>
                                </tr>
                            )}
                            {!loading && !error && filteredUsers.map((user,index) => (
                                <tr key={user.id}>
                                    <td className="table-order-id">{index + 1}</td>
                                    <td>
                                        <div className="table-user-name">{user.username}</div>
                                    </td>
                                    <td>{user.email}</td>
                                    <td>{user.phoneNumber || "N/A"}</td>
                                    <td>
                                        <div className="d-flex justify-content-center gap-1">
                                            <button
                                                type="button"
                                                className="table-btn-action"
                                                title="View user"
                                                onClick={() => console.log("View:", user.id)}
                                            >
                                                <i className="bi bi-eye"></i>
                                            </button>
                                            <button
                                                type="button"
                                                className="table-btn-action"
                                                title="Edit user"
                                                onClick={() => console.log("Edit:", user.id)}
                                            >
                                                <i className="bi bi-pencil"></i>
                                            </button>
                                            <button
                                                type="button"
                                                className="table-btn-action delete"
                                                title="Delete user"
                                                onClick={() => console.log("Delete:", user.id)}
                                            >
                                                <i className="bi bi-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {!loading && !error && filteredUsers.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="text-center py-4 text-muted">No users found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="table-footer-control">
                    <span className="table-pagination-info">
                        Showing {filteredUsers.length} of {users.length} users
                    </span>
                </div>
            </div>
        </>
    );
}