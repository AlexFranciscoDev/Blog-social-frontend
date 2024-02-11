import React, { useState, useEffect } from 'react'
import { Global } from '../../helpers/Global';

export const Discover = () => {
  useEffect(() => {
    getPosts();
  }, [])

  const [posts, setPosts] = useState([]);
  const token = localStorage.getItem('token');
  // Get all posts
  const getPosts = async () => {
    const request = await fetch(Global.url + 'post', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      }
    });
    const response = await request.json();
    console.log(response);
    if (response.status === 'Success') {
      setPosts(response.posts);
    }
  }
  return (
    <div className='container'>
      <div className="posts-container">
        {posts.map(post => {
          return (
            <div className="post">
              <img src={Global.url + 'post/postImage/' + post.image} className='post-img' alt="post-img" />
              <div className="post-contain">
                <h3 className='post-title'>{post.title}</h3>
                <p className='post-content'>{post.content}</p>
                <div className='post-details'>
                  <a className="link" href='#'>View more</a>
                  <div className="post-author">
                    {/* <img src="./src/assets/img/profile.png" width='40' alt="post-author" /> */}
                    {post.author.image == 'default.png' ?
                      <img className='post-author-image' src={Global.url + 'user/profileimage/default.jpg'} width='40' alt="post-author" />
                      :
                      <img className='post-author-image' src={Global.url + 'user/profileimage/' + post.author.image} width='40' alt="post-author" />
                    }
                    <span className='post-author-name'>@{post.author.nick}</span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
