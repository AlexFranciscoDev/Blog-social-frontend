import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Global } from '../../helpers/Global';

export const New = () => {
  const [ postSaved, setPostSaved ] = useState('');
  const navigate = useNavigate();
  const userId = localStorage.getItem('user')._id;

  const newPost = async (e) => {
    e.preventDefault();
    const { title, content, featuredImage } = e.target;
    const imageInput = document.querySelector('#featuredImage');
    const imageFile = imageInput.files[0];
    const formData = new FormData();
    let newPost = {
      title: title.value,
      content: content.value,
      featuredImage: imageFile
    }
    for (const [fieldName, fieldValue] of Object.entries(newPost)) {
      formData.append(fieldName, fieldValue);
    }
    for (const value of formData.values()) {
      console.log(value);
    }
    const request = await fetch(Global.url + 'post/save', {
      method: 'POST',
      body: formData,
      headers: {
        'Authorization': localStorage.getItem('token')
      }
    })
    const data = await request.json();
    if (data.status === 'Success') {
      setPostSaved('Saved');
      setTimeout(() => navigate('/blog/posts/' + userId), 2000);
    } else {
      setPostSaved('Error');
    }
  }
  return (
    <>
      <div className='container'>
        <div className='create-post-container'>
          <div className="form-container">
            {postSaved == 'Saved' && <span className='alert alert-success'>Post saved succesfully</span>}
            {postSaved == 'Error' && <span className='alert alert-danger'>Post not saved</span>}
            <form onSubmit={newPost}>
              <div className='form-row'>
                <div className='form-group'>
                  <label htmlFor="title">Title:</label>  <br />
                  <input type="text" name="title" id="title" />
                </div>
              </div>
              <div className="form-row">
                <div className='form-group'>
                  <label htmlFor="content">Content:</label>  <br />
                  <textarea type="text" name="content" id="content" rows='10' ></textarea>
                </div>
              </div>
              <div className="form-row">
                <div className='form-group'>
                  <label htmlFor="featuredImage">
                    Change profile picture:
                    <input type="file" name="featuredImage" id="featuredImage" />
                  </label>
                </div>
              </div>
              <input type="submit" className='btn' value="Create post" />
            </form>
          </div>
        </div>
      </div >
    </>
  )
}
