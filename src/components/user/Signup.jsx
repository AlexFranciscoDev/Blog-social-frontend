import React from 'react'

export const Signup = () => {
  return (
    <div className='container'>
      <div className="signup">
        <img className='section-img' src="../src/assets/img/blog-post.svg" alt='signup' />
        <div className='section-form'>
          <form action="">
            <p className='form-row'>
              <div className='form-group'>
                <label htmlFor="name">Name</label>  <br />
                <input type="text" name="name" id="name" />
              </div>
              <div className='form-group'>
                <label htmlFor="surname">Surname</label> <br />
                <input type="text" name="surname" id="surname" />
              </div>
            </p>

            <p className='form-row'>
              <div className='form-group'>
                <label htmlFor="nick">Nick</label>  <br />
                <input type="text" name="nick" id="nick" />
              </div>
              <div className='form-group'>
                <label htmlFor="email">Email</label> <br />
                <input type="email" name="email" id="email" />
              </div>
            </p>

            <p className='form-row'>
              <div className='form-group'>
                <label htmlFor="password">Password</label>  <br />
                <input type="password" name="password" id="password" />
              </div>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
