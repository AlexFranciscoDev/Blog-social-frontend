import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';
import { Global } from '../../helpers/Global';
import useAuth from '../../hooks/useAuth';
// Import time ago
import ReactTimeAgo from 'react-time-ago';

export const Discover = () => {
  useEffect(() => {
    getPosts();
  }, [])

  const [posts, setPosts] = useState([]);
  const [more, setMore] = useState(true);
  const token = localStorage.getItem('token');
  const { auth } = useAuth();
  const userId = auth._id;
  const [page, setPage] = useState(1);
  // Get all posts
  const getPosts = async (page = 1) => {
    // If there are posts already add the new ones
    const request = await fetch(Global.url + 'post/' + page, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      }
    });
    const response = await request.json();
    if (response.status === 'Success') {
      if (posts.length > 0) {
        let newPosts = await response.posts.docs;
        newPosts = [...posts, ...newPosts];
        setPosts(newPosts);
        setPage(page);
      } else {
        setPosts(response.posts.docs);
      }
    }

    page < response.posts.totalPages ? setMore(true) : setMore(false);
  }
  return (
    <div className='container'>
      <div className="posts-container">
        {posts.map(post => {
          return (
            <div className="post" key={post._id}>
              <Link className="link" to={'/blog/post/' + post._id}>
                <img src={Global.url + 'post/postImage/' + post.image} className='post-img' alt="post-img" />
              </Link>
              <div className="post-contain">
                <Link className="link" to={'/blog/post/' + post._id}>
                  <h3 className='post-title'>{post.title}</h3>
                </Link>
                <p className='post-content'>{post.content}</p>

                <div className='post-details'>
                  <Link className="link" to={'/blog/post/' + post._id}>View more</Link>
                  <div className="post-author">
                    <span className='post-created-at'><ReactTimeAgo date={new Date(post.created_at)} locale='en-EN' /></span>
                    {post.author.image == 'default.png' ?
                      <img className='post-author-image' src={Global.url + 'user/profileimage/default.jpg'} width='40' alt="post-author" />
                      :
                      <img className='post-author-image' src={Global.url + 'user/profileimage/' + post.author.image} width='40' alt="post-author" />
                    }
                    <span className='post-author-name'><Link to={'/blog/user/' + post.author._id} className='link'>@{post.author.nick}</Link></span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      <div className='btn-container'>
        {more &&
          <button className='btn btn-viewmore' onClick={() => getPosts(page + 1)}>Ver más</button>
        }
      </div>
    </div>
  )
}
