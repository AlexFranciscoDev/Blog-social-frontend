import React, { useState, useEffect } from 'react'
import useAuth from '../../hooks/useAuth';
import useProfile from '../../hooks/useProfile';
import { Link } from 'react-router-dom';
import { Global } from '../../helpers/Global';
import { getPostImageUrl } from '../../helpers/imageHelpers';
import ReactTimeAgo from 'react-time-ago';
import { ModalPost } from '../post/ModalPost';
/**
 * TESTING  
 * 1. Create a hook to fetch the posts
 * 2. Create a state to store the posts
 * 3. Create a state to store the page
 * 4. Create a state to store the more
 * 5. Create a state to store the isOpen
 * 6. Create a state to store the modalPostId
 * 7. Create a state to store the modalPostId
 * 8. Create a state to store the modalPostId
 * 9. Create a state to store the modalPostId
 * 10. Create a state to store the modalPostId
 * 11. Create a state to store the modalPostId
 * 12. Create a state to store the modalPostId
 * 13. Create a state to store the modalPostId
 * 14. Create a state to store the modalPostId
 * 15. Create a state to store the modalPostId
 * 16. Create a state to store the modalPostId
 * 17. Create a state to store the modalPostId
 */

/**
 * 
 * TESTING
 * 
 * Definir el comportamiento clave a cubrir

Enumera qué debe hacer Posts: cargar posts (fetch con token y paginación), renderizar cada post con imagen/título/contenido, mostrar acciones condicionadas (ver/editar/borrar), y manejar el modal de eliminación.
Decide qué aspectos te gustaría verificar primero (ej. simulación de fetch, renderizado condicional, botón “Ver más” habilitado/ deshabilitado).
Preparar el entorno de testing

Confirma que el proyecto ya tiene Jest + React Testing Library (parece que sí por setupTests.js).
Revisa si necesitas mocks globales para fetch, ReactTimeAgo, useAuth, useProfile y ModalPost. Prepara utilidades de ayuda (__mocks__/, jest.fn() o msw ligero si lo prefieres).
Crea un archivo nuevo Posts.test.jsx e importa lo necesario.
Escribir pruebas incrementales

Comienza con una prueba sencilla: renderiza Posts con mocks de hooks y asegúrate de que muestra “Posts” o texto esperado.
Añade una prueba que simule la carga exitosa de posts (mock de fetch) y verifica que se rendericen títulos/imágenes.
Añade otra para la paginación: simula dos páginas, haz clic en “Ver más” (o simula llamada a getProfilePosts) y compara el número de posts.
Verifica condicionales de UI, por ejemplo que el botón “Edit post” sólo aparece si auth._id === user._id.
Prueba el modal: controla el estado isOpen con clicks y confirma que el modal se monta.
Iterar y documentar

Después de cada prueba, asegúrate de limpiar mocks (jest.clearAllMocks()) y de que los snapshots/expect no dependen de datos reales.
Mantén notas de qué pruebas te costaron más para que puedas aprender React Testing Library mientras aplicas lo visto.
Verificación final

Corre npm test Posts.test.jsx y ajusta las pruebas si hacen falta.
Si quieres seguir aprendiendo, puedes replicar el patrón en otros componentes del proyecto (por ejemplo Profile o ModalPost).
 */


export const Posts = () => {
  //router.get('/user/:id', check.auth, PostController.getPostsByUser);
  const { auth } = useAuth();
  const { user, getProfileData } = useProfile(auth._id);
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [more, setMore] = useState(true);
  const [modalPostId, setModalPostId] = useState(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (auth._id) getProfileData();
  }, [auth._id])

  useEffect(() => {
    if (!user._id) return;
    getPosts();
  }, [user._id])

  const getPosts = async (page = 1) => {
    if (!user?._id) return;  // Validación extra de seguridad
    try {
      const request = await fetch(Global.url + 'post/user/' + user._id + '/' + page, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token
        }
      });
      const data = await request.json();
      if (data.status === 'Success') {
        // Check if there's more than one post, so we gonna add the new posts
        if (posts.length >= 1) {
          let newPosts = data.posts.docs;
          newPosts = [...posts, ...newPosts];
          setPosts(newPosts);
          setPage(page);
        }
        setPosts([...posts, ...data.posts.docs]);
      }
      page < data.posts.totalPages ? setMore(true) : setMore(false);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }

  }

  return (
    <div className='container'>
      <div className='myposts-container'>
        <div className='posts-profile-container'>
          {posts.map(post => {
            return (
              <div className="post" key={post._id}>
                <Link className="link" to={'/blog/post/' + post._id}>
                  <img src={getPostImageUrl(post.image)} className='post-img' alt="post-img" onError={(e) => { e.target.src = '/img/blog-post.svg' }} />
                </Link>
                <div className="post-contain">
                  <Link className="link" to={'/blog/post/' + post._id}>
                    <h3 style={{color: 'black'}} className='post-title'>{post.title}</h3>
                  </Link>
                  <p className='post-content'>{post.content}</p>
                  <div className='post-details'>
                    <div className='post-links'>
                      <Link className="link" to={'/blog/post/' + post._id}>View more</Link>
                      {auth._id === user._id &&
                        <Link className="link" to={'/blog/edit/' + post._id}>Edit post</Link>
                      }
                      <a onClick={() => setModalPostId(post._id)} className='link-danger'>Delete post</a>
                      {modalPostId === post._id && <ModalPost setIsOpen={() => setModalPostId(null)} postId={post._id} />}
                    </div>
                    <span className='post-created-at'><ReactTimeAgo date={new Date(post.created_at)} locale='en-EN' /></span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <div className='btn-container'>
        {more &&
          <button className='btn btn-viewmore' onClick={() => getPosts(page + 1)}>Ver más</button>
        }
      </div>
    </div>
  )
}
