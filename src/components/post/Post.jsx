import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import useProfile from '../../hooks/useProfile';
import { Global } from '../../helpers/Global';
import useAuth from '../../hooks/useAuth';
import ReactTimeAgo from 'react-time-ago';
import '../../assets/css/comment.css';

export const Post = () => {
    const params = useParams();
    const { auth } = useAuth();
    const [author, setAuthor] = useState({});
    const [post, setPost] = useState({});
    const [createdAt, setCreatedAt] = useState('');
    const [comments, setComments] = useState([]);
    const [expandedComments, setExpandedComments] = useState([]);
    const [expandedEditComments, setExpandedEditComments] = useState([]);
    const [expandedEditResponses, setExpandedEditResponses] = useState([]);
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
        if (response.status === 'Success') {
            // Post information
            setPost(response.post);
            // Post author
            setAuthor(response.post.author);
            // Post date
            setCreatedAt(response.post.created_at);
            // Post comments
            if (response.post.comments) {
                setComments(response.post.comments)
            }
        }
    }

    /**
     * addComment
     */
    const addComment = async (e) => {
        e.preventDefault();
        let comment = e.target.comment.value;
        const newComment = {
            content: comment
        };
        const request = await fetch(Global.url + 'comment/save/' + params.id, {
            method: 'POST',
            body: JSON.stringify(newComment), // Convertir a JSON
            headers: {
                'Content-Type': 'application/json',
                'Authorization': localStorage.getItem('token')
            }
        });
        const data = await request.json();
        if (data.status === 'Success') {
            setComments([...comments, data.comment]);
            getPost(); // Volver a cargar el post para recoger los últimos comentarios
        }

    }

    /**
     * addRespond
     */
    const addRespond = async (e, commentId) => {
        e.preventDefault();
        console.log('addding respond to comment');
        let respond = e.target.respond.value;
        console.log('respond: ' + respond);
        let newRespond = {
            content: respond
        }
        const request = await fetch(Global.url + 'comment/reply/' + commentId, {
            method: 'POST',
            body: JSON.stringify(newRespond),
            headers: {
                'Content-Type': 'application/json',
                'Authorization': localStorage.getItem('token')
            }
        })
        const data = await request.json();
        if (data.status === 'Success') {
            toggleCommentResponse(commentId);
            getPost(); // Volver a cargar el post para recoger los últimos comentarios
        }
    }

    /**
     * editComment
     */
    const editComment = async (e, commentId) => {
        e.preventDefault();
        let contentValue = e.target.content.value;
        let content = { content: contentValue };
        const request = await fetch(Global.url + 'comment/edit/' + commentId, {
            method: 'PUT',
            body: JSON.stringify(content),
            headers: {
                'Content-Type': 'application/json',
                'Authorization': localStorage.getItem('token')
            }
        })
        const data = await request.json();
        if (data.status === 'Success') {
            console.log('comment edited successfully');
            toggleEditComment(commentId);
            toggleEditResponse(commentId);
            getPost();
        }
    }
    /**
     * deleteComment
     */
    const deleteComment = async (commentId) => {
        const request = await fetch(Global.url + 'comment/delete/' + commentId, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': localStorage.getItem('token')
            }
        });
        const data = await request.json();
        if (data.status === 'Success') {
            getPost();
        }
    }
    /**
     * toggleCommentResponse
     * toggle only the response which i clicked previously
     */
    const toggleCommentResponse = (commentId) => {
        if (expandedComments.includes(commentId)) {
            setExpandedComments(expandedComments.filter(id => id !== commentId))
        } else {
            setExpandedComments([...expandedComments, commentId]);
        }
    }

    const toggleEditComment = (commentId) => {
        if (expandedEditComments.includes(commentId)) {
            setExpandedEditComments(expandedEditComments.filter(id => id !== commentId))
        } else {
            setExpandedEditComments([...expandedEditComments, commentId]);
        }
    }

    const toggleEditResponse = (commentId) => {
        if (expandedEditResponses.includes(commentId)) {
            setExpandedEditResponses(expandedEditResponses.filter(id => id !== commentId))
        } else {
            setExpandedEditResponses([...expandedEditResponses, commentId]);
        }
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
                        {/* Comments */}
                        {
                            comments.map((comment) => {
                                return (
                                    <div className='comment-container' key={comment._id}>
                                        <div className='comment-author'>
                                            <img width='30' className='profile-img' src={Global.url + 'user/profileImage/' + comment.author.image} alt="profile-img" />
                                            <span>{comment.author.name} {comment.author.surname}</span>
                                        </div>
                                        <p className='comment-content'>{comment.content}</p>
                                        {auth._id === comment.author._id &&
                                            <div>
                                                <div className='comment-buttons'>
                                                    <button className='respond' onClick={() => toggleEditComment(comment._id)}>Edit comment</button>
                                                    <a className='link-danger' onClick={() => deleteComment(comment._id)}>Delete comment</a>
                                                </div>
                                                <div>
                                                    {expandedEditComments.includes(comment._id) && (
                                                        <form onSubmit={(e) => { e.preventDefault(); editComment(e, comment._id); }}>
                                                            <label htmlFor="content">
                                                                <textarea name="content" cols="30" rows="1" placeholder='Edit...' defaultValue={comment.content}>
                                                                </textarea>
                                                            </label>
                                                            <input type="submit" className='btn' value="Edit comment" />
                                                        </form>
                                                    )}
                                                </div>
                                            </div>
                                        }
                                        {/* Responses */}
                                        <div className="comment-responses">
                                            {comment.responses.length > 0 && <h4 className='response-title'>Responses</h4>}
                                            {comment.responses ?
                                                comment.responses.map((response) => {
                                                    return (
                                                        <div className='comment-container' key={response._id}>
                                                            <div className='comment-author'>
                                                                <img width='30' className='profile-img' src={Global.url + 'user/profileImage/' + response.author.image} alt="profile-img" />
                                                                <span>{response.author.name} {response.author.surname}</span>
                                                            </div>
                                                            <p className='response-content'>{response.content}</p>
                                                            {auth._id === response.author._id &&
                                                                <div>
                                                                    <div className='comment-buttons'>
                                                                        <button className='respond' onClick={() => toggleEditResponse(response._id)}>Edit response</button>
                                                                        <a className='link-danger' onClick={() => deleteComment(response._id)}>Delete response</a>
                                                                    </div>
                                                                    <div>
                                                                        {expandedEditResponses.includes(response._id) && (
                                                                            <form onSubmit={(e) => { e.preventDefault(); editComment(e, response._id); }}>
                                                                                <label htmlFor="content">
                                                                                    <textarea name="content" cols="30" rows="1" placeholder='Edit...' defaultValue={response.content}>
                                                                                    </textarea>
                                                                                </label>
                                                                                <input type="submit" className='btn' value="Edit comment" />
                                                                            </form>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            }
                                                        </div>
                                                    )
                                                })

                                                :
                                                ''
                                            }
                                        </div>
                                        {/* Response form */}
                                        <button className='respond' onClick={() => toggleCommentResponse(comment._id)}>Respond</button>
                                        {expandedComments.includes(comment._id) && (
                                            <form onSubmit={(e) => { e.preventDefault(); addRespond(e, comment._id); }}>
                                                <label htmlFor="respond">
                                                    <textarea name="respond" cols="30" rows="1" placeholder='Message...'>
                                                    </textarea>
                                                </label>
                                                <input type="submit" className='btn' value="Add comment" />
                                            </form>
                                        )}
                                    </div>

                                )
                            })
                        }
                        <h3 className='subtitle'>What do you think?</h3>
                        <form onSubmit={addComment}>
                            <label htmlFor="comment">
                                <textarea name="comment" cols="30" rows="4" placeholder='Message...'>
                                </textarea>
                            </label>
                            <input type="submit" className='btn' value="Add comment" />
                        </form>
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
