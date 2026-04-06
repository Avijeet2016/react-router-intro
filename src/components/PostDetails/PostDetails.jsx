import React from 'react';
import { useLoaderData, useNavigate, useParams } from 'react-router';

const PostDetails = () => {
    const post = useLoaderData();
    const navigate = useNavigate();

    const params = useParams();
    console.log(params);

    return (
        <div>
            Post ID: {post.id}
            {post.title}
            {post.body}
            <button onClick={()=> navigate(-1)}>Go Back</button>
        </div>
    );
};

export default PostDetails;