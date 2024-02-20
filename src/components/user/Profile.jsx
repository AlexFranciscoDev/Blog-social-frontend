import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Global } from '../../helpers/Global';

export const Profile = () => {
  const [user, setUser] = useState({});
  const [posts, setPosts] = useState([]);
  const params = useParams();
  const token = localStorage.getItem('token');
  useEffect(() => {
    getProfileData();
    getProfilePosts();
  }, [])
  useEffect(() => {
    getProfileData();
  }, [params])
  // Get user info
  const getProfileData = async () => {
    const request = await fetch(Global.url + 'user/profile/' + params.id, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      }
    });
    const data = await request.json();
    if (data.status === 'Success') {
      setUser(data.user);
    }
  }

  // Get posts of user
  const getProfilePosts = async () => {
    const request = await fetch(Global.url + 'post/user/' + params.id, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      }
    });
    const data = await request.json();
    if (data.status === 'Success') {
      setPosts(data.posts);
    }
  }

  return (
    <div className='container'>
      <div className='profile-container'>
        <div className='posts-profile-container'>
          {posts.map(post => {
            return (
              <div className="post" key={post._id}>
                <img src={Global.url + 'post/postImage/' + post.image} className='post-img' alt="post-img" />
                <div className="post-contain">
                  <h3 className='post-title'>{post.title}</h3>
                  <p className='post-content'>{post.content}</p>
                  <div className='post-details'>
                    <a className="link" href='#'>View more</a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <div className='sidebar'>
          <div className='profile'>
            {user.image !== 'default.png' ?
              <img className='profile-img' width='90' src={Global.url + 'user/profileimage/' + user.image} alt="user-img" />
              :
              <img className='profile-img' width='90' src={Global.url + 'user/profileimage/default.jpg'} alt="user-img" />}
            <h3 className='username'>{user.name} {user.surname}</h3>
            <p className='nick'>@{user.nick}</p>
          </div>
          <div className='btn-container'>
            <Link to='/'><button className='btn'>Edit profile</button></Link>
            <Link to='/'><button className='btn'>Delete profile</button></Link>
          </div>
        </div>
      </div>
    </div>
  )
}
