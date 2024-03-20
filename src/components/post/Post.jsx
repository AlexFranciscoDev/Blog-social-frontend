import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import useProfile from '../../hooks/useProfile';
import { Global } from '../../helpers/Global';
import useAuth from '../../hooks/useAuth';
import ReactTimeAgo from 'react-time-ago';

export const Post = () => {
    const params = useParams();
    const {auth} = useAuth();
    const [author, setAuthor] = useState({});
    const [post, setPost] = useState({});
    const [createdAt, setCreatedAt] = useState('');
    useEffect(() => {
        getPost();
    }, [])

    /**
     * getPost
     */
    const getPost = async () => {
        const request = await fetch(Global.url + 'post/singlePost/' + params.id, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': localStorage.getItem('token')
            }
        });
        const response = await request.json();
        console.log(response);
        if (response.status === 'Success') {
            setPost(response.post);
            setAuthor(response.post.author);
            setCreatedAt(response.post.created_at);
        }
    }
    /**
     * getComments
     */
    const getComments = async () => {

    }
    return (
        <>
            <div className='container'>
                <div className='singlepost-container'>
                    <div className='post-container'>
                        <img className='postImage' src={Global.url + 'post/postImage/' + post.image} alt="post-img" />
                        <h1 className='title'>{post.title}</h1>
                        {post.created_at &&
                            <span className='post-created-at'><ReactTimeAgo date={new Date(post.created_at)} locale='en-EN' /></span>
                        }
                        <p>{post.content}</p>
                        <h3 className='subtitle'>Comments:</h3>
                    </div>

                    <div className='sidebar'>
                        <div className='profile'>
                            {author.image !== 'default.png' ?
                                <img className='profile-img' width='90' src={Global.url + 'user/profileimage/' + author.image} alt="user-img" />
                                :
                                <img className='profile-img' width='90' src={Global.url + 'user/profileimage/default.jpg'} alt="user-img" />}
                            <h3 className='username'>{author.name} {author.surname}</h3>
                            <p className='nick'>@{author.nick}</p>
                        </div>
                        {
                            author._id === auth._id &&
                            < Link to={'/blog/edit/' + params.id} ><button className='btn btn-justify'>Edit post</button></Link>
                        }
                </div>
            </div>
        </div >
        </>
    )
}
