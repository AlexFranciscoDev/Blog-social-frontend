import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

export const Logout = () => { 
  const navigate = useNavigate();
  useEffect(() => {
    setTimeout(() => {
      localStorage.clear();
      window.location.reload();
    }, 1500)
  })

  
  return (
    <div className='container'>Cerrando sesión...</div>
  )
}
