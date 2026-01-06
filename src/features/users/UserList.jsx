// User list components - project 1

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "./userSlice";

export default function UserList() {
    const dispatch = useDispatch();
    const { data, loading, error } = useSelector(s => s.users);

    useEffect(() => { dispatch(fetchUsers()); }, []);

    if (loading) return <p>Loading users...</p>;
    if (error) return <p>{error}</p>;

    return (
        <ul>
            <h1>User List</h1>
            {data.map(u => <li style={{color: "blueviolet" }} key={u.id}>{u.name}</li>)} 
        </ul>
    );
}
