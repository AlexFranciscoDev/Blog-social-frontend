import React from 'react';
import * as Yup from 'yup';
import { useFormik } from 'formik';

const validationSchema = Yup.object().shape({
  name: Yup.string()
  .min(3, 'Name is too short')
  .max(40, 'Name is too long')
  .required('Field is required')
})
export const Signup = () => {

  const formik = useFormik({
    initialValues: {},
    validationSchema,
    onSubmit: values => {
      console.log(values);
    }
  })

  return (
    <div className='container'>
      <div className="signup">
        <img className='section-img' src="../src/assets/img/blog-post.svg" alt='signup' />
        <div className='section-form'>
          <form action="" onSubmit={formik.handleSubmit}>
            <div className='form-row'>
              <div className='form-group'>
                <label htmlFor="name">Name</label>  <br />
                <input type="text" name="name" id="name" onChange={formik.handleChange}/>
                {formik.errors.name && formik.touched.name ? formik.errors.name : ''}
              </div>
              <div className='form-group'>
                <label htmlFor="surname">Surname</label> <br />
                <input type="text" name="surname" id="surname" />
              </div>
            </div>

            <div className='form-row'>
              <div className='form-group'>
                <label htmlFor="nick">Nick</label>  <br />
                <input type="text" name="nick" id="nick" />
              </div>
              <div className='form-group'>
                <label htmlFor="email">Email</label> <br />
                <input type="email" name="email" id="email" />
              </div>
            </div>

            <div className='form-row'>
              <div className='form-group'>
                <label htmlFor="password">Password</label>  <br />
                <input type="password" name="password" id="password" />
              </div>
            </div>
            <input type="submit" value="Send" />
          </form>
        </div>
      </div>
    </div>
  )
}
