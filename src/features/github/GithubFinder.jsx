// Github finder components - project 4

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchGithub } from "./githubSlice";

export default function GithubFinder() {
    const [name, setName] = useState("");
    const dispatch = useDispatch();
    const { user, loading, error } = useSelector(s => s.github);

    return (
        <>
            <h2>Github Finder</h2>
            <input onChange={e => setName(e.target.value)} />{" "}
            <button onClick={() => dispatch(fetchGithub(name))} style={{color: "white", backgroundColor: "orange" }}>
                Search
            </button>

            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}

            {user && (
                <>
                    <img src={user.avatar_url} width="100" />
                    <p>Repos: {user.public_repos}</p>
                    <p>Followers: {user.followers}</p>
                </>
            )}
        </>
    );
}
