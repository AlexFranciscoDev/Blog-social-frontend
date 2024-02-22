import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Global } from '../../helpers/Global';
// Import time ago
import ReactTimeAgo from 'react-time-ago';

export const Profile = () => {
  const [user, setUser] = useState({});
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [more, setMore] = useState(true);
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
  const getProfilePosts = async (page = 1) => {
    const request = await fetch(Global.url + 'post/user/' + params.id + '/' + page, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      }
    });
    const data = await request.json();
    console.log(data);
    if (data.status === 'Success') {
      if (posts.length > 0) {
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
                <img src={Global.url + 'post/postImage/' + post.image} className='post-img' alt="post-img" />
                <div className="post-contain">
                  <h3 className='post-title'>{post.title}</h3>
                  <p className='post-content'>{post.content}</p>
                  <div className='post-details'>
                    <a className="link" href='#'>View more</a>
                    <span className='post-created-at'><ReactTimeAgo date={post.created_at} locale='en-EN'  /></span>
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
