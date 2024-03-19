import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import useProfile from '../../hooks/useProfile';
import { Global } from '../../helpers/Global';
import useAuth from '../../hooks/useAuth';
import ReactTimeAgo from 'react-time-ago';
import { ModalPost } from './ModalPost';

export const Edit = () => {
    const params = useParams();
    const [author, setAuthor] = useState({});
    const [post, setPost] = useState({});
    const [postEdited, setPostEdited] = useState('');
    const [createdAt, setCreatedAt] = useState('');
    const [postImageMessage, setPostImageMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    useEffect(() => {
        getPost();
    }, [])

    /**
     * getPost
     * get data info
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
            setPost(response.post);
            setAuthor(response.post.author);
            setCreatedAt(response.post.created_at);
        }
    }

    /**
     * editPost
     * Change post data
     */
    const editPost = async (e) => {
        e.preventDefault();
        let target = e.target;
        let post = {
            title: target.title.value,
            content: target.content.value
        }
        const request = await fetch(Global.url + 'post/edit/' + params.id, {
            method: 'PUT',
            body: JSON.stringify(post),
            headers: {
                'Content-Type': 'application/json',
                'Authorization': localStorage.getItem('token')
            }
        })
        const data = await request.json();
        data.status === 'Success' ? setPostEdited('Updated') : setPostEdited('Error');
    }

    /**
     * changePostPicture
     * Change post picture
     */
    const changePostPicture = async (e) => {
        e.preventDefault();
        const imageInput = document.querySelector('#featuredImage');
        const formData = new FormData();
        if (!imageInput.files[0]) {
            setPostImageMessage('Error');
            return;
        }
        formData.append('featuredImage', imageInput.files[0]);
        console.log(formData);
        const request = await fetch(Global.url + 'post/upload/' + params.id, {
            method: 'POST',
            body: formData,
            headers: {
                Authorization: localStorage.getItem('token')
            }
        })
        const data = await request.json();
        if (data.status === 'Success') {
            setPostImageMessage('Image updated')
        }
        setLoading(true);
        setTimeout(() => {
            window.location.reload();
            setLoading(false);
        }, 2000)
    }


    return (
        <>
            {loading ?
                <div className="loadingio-spinner-rolling-9o7iyipvbda"><div className="ldio-2jbs1tgnxnc">
                    <div></div>
                </div></div>
                :
                <div className='container'>
                    <div className='singlepost-container'>
                        <div className='post-container'>
                            <img className='postImage' src={Global.url + 'post/postImage/' + post.image} alt="post-img" />
                            {postImageMessage == 'Image updated' && <span className='alert alert-success'>Image changed succesfully</span>}
                            {postImageMessage == 'Error' && <span className='alert alert-danger'>An error occurred</span>}
                            <form className='changePostImg' onSubmit={changePostPicture}>
                                <label htmlFor="featuredImage">
                                    <input type="file" name="featuredImage" id="featuredImage" />
                                </label>
                                <input type="submit" className='btn' value="Change image" />
                            </form>
                            <h3 className='title'>Edit post</h3>
                            <form onSubmit={editPost}>
                                {postEdited == 'Updated' && <span className='alert alert-success'>Post updated succesfully</span>}
                                {postEdited == 'Error' && <span className='alert alert-danger'>Post not updated</span>}
                                <div className='form-row'>
                                    <div className='form-group'>
                                        <label htmlFor="title">Title:</label>  <br />
                                        <input type="text" name="title" id="title" defaultValue={post.title} />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className='form-group'>
                                        <label htmlFor="content">Content:</label>  <br />
                                        <textarea type="text" name="content" id="content" rows='10' defaultValue={post.content}></textarea>
                                    </div>
                                </div>
                                <input type="submit" className='btn' value="Save changes" />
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
                            <Link to={'/blog/post/' + params.id} ><button className='btn btn-justify'>View post</button></Link>
                            <button className='btn btn-justify' onClick={() => setIsOpen(true)}>Delete post</button>
                            {isOpen && <ModalPost setIsOpen={setIsOpen} />}
                        </div>
                    </div>
                </div>
            }
        </>
    )
}
