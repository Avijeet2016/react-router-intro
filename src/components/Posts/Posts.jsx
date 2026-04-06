import React from 'react';
import Post from '../Post/Post';
import { useLoaderData } from 'react-router';

const Posts = () => {
    const posts = useLoaderData();
    return (
        <div>
            <h2>These are Posts</h2>
            {
                posts.map(post => <Post key={post.id} post={post}></Post>)
            }
        </div>
    );
};

export default Posts;