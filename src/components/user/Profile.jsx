import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Global } from '../../helpers/Global';
import { getPostImageUrl, getProfileImageUrl } from '../../helpers/imageHelpers';
// Import time ago
import ReactTimeAgo from 'react-time-ago';
import useAuth from '../../hooks/useAuth';
import useProfile from '../../hooks/useProfile';
import { ModalPost } from '../post/ModalPost';

export const Profile = () => {
  const { auth } = useAuth();
  // const [user, setUser] = useState({});
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [more, setMore] = useState(true);
  const params = useParams();
  const token = localStorage.getItem('token');
  const [isOpen, setIsOpen] = useState(false);
  const { user, getProfileData } = useProfile(params.id); // Calling useProfile hook to get the data of user
  // First useEffect when component is loaded
  useEffect(() => {
    getProfileData();
    getProfilePosts();
  }, [])
  // Second useEffect, in case we change to another profile
  useEffect(() => {
    posts.length = 0;
    getProfilePosts();
    getProfileData();
  }, [params])

  // Get posts of user
  const getProfilePosts = async (page = 1) => {
    const request = await fetch(Global.url + 'post/user/' + params.id + '/' + page, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      }
    });
    const data = await request.json();
    if (data.status === 'Success') {

      if (posts.length >= 1) {
        let newPosts = await data.posts.docs;
        newPosts = [...posts, ...newPosts];
        setPosts(newPosts);
        setPage(page);
      }
      setPosts([...posts, ...data.posts.docs]);
    }
    page < data.posts.totalPages ? setMore(true) : setMore(false);
  }

  return (
    <div className='container'>
      <div className='profile-container'>
        <div className='posts-profile-container'>
          {posts.map(post => {
            return (
              <div className="post" key={post._id}>
                <Link className="link" to={'/blog/post/' + post._id}><img src={getPostImageUrl(post.image)} className='post-img' alt="post-img" onError={(e) => { e.target.src = '/img/blog-post.svg' }} /></Link>
                <div className="post-contain">
                  <Link className="link" to={'/blog/post/' + post._id}><h3 style={{color: 'black'}} className='post-title'>{post.title}</h3></Link>
                  <p className='post-content'>{post.content}</p>
                  <div className='post-details'>
                    <div className='post-links'>
                      <Link className="link" to={'/blog/post/' + post._id}>View more</Link>
                      {auth._id === user._id &&
                      <div className="edit-delete-btn">
                        <Link className="link" to={'/blog/edit/' + post._id}>Edit post</Link>
                        <a onClick={() => setIsOpen(true)} className='link-danger'>Delete post</a>
                        {isOpen && <ModalPost setIsOpen={setIsOpen} postId={post._id}/>}
                      </div>
                      }
                    </div>
                    <span className='post-created-at'><ReactTimeAgo date={new Date(post.created_at)} locale='en-EN' /></span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <div className='btn-container'>
          {more &&
            <button className='btn btn-viewmore' onClick={() => getProfilePosts(page + 1)}>Ver más</button>
          }
        </div>
        <div className='sidebar'>
          <div className='profile'>
            <img className='profile-img' width='90' src={getProfileImageUrl(user.image)} alt="user-img" />
            <h3 className='username'>{user.name} {user.surname}</h3>
            <p className='nick'>@{user.nick}</p>
          </div>
          {auth._id == user._id &&
            <div className='btn-container'>
              <Link to={'/blog/edit-user/' + auth._id}><button className='btn'>Edit profile</button></Link>
            </div>
          }
        </div>
      </div>
    </div>
  )
}
