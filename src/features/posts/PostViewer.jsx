// Post viewer components - project 2


import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "./postSlice";

export default function PostViewer() {
    const dispatch = useDispatch();
    const { posts, loading, error } = useSelector(s => s.posts);

    useEffect(() => { dispatch(fetchPosts()); }, []);

    if (loading) return <p>Loading posts...</p>;
    if (error) return <p>{error}</p>;

    return posts.slice(0, 10).map((p) => (
        <h4 key={p.id}>{p.title}</h4>   
    ));

}
