/**
 * GUÍA DE TESTING PARA POSTS.JSX
 *
 * En React Testing Library, testamos:
 * 1. Lo que VE el usuario (elementos renderizados)
 * 2. Las INTERACCIONES que hace (clicks, inputs)
 * 3. El COMPORTAMIENTO resultante (cambios en UI, llamadas a funciones)
 *
 * Estructura de cada test:
 * - ARRANGE: Preparar el escenario (datos, mocks, componente)
 * - ACT: Ejecutar la acción (render, click, etc)
 * - ASSERT: Verificar que pasó algo (expect)
 */

import React from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { Posts } from './Posts';
import * as useAuthModule from '../../hooks/useAuth';
import * as useProfileModule from '../../hooks/useProfile';

// ============================================================================
// MOCKS GLOBALES
// ============================================================================

// Mock de localStorage
const localStorageMock = (() => {
  let store = {};

  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => {
      store[key] = value.toString();
    },
    removeItem: (key) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    }
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});

// Mock de fetch global
global.fetch = jest.fn();

// Mock de ReactTimeAgo
jest.mock('react-time-ago', () => {
  return function MockReactTimeAgo({ date }) {
    return <span>{date?.toISOString() || 'Invalid date'}</span>;
  };
});

// Mock de ModalPost
jest.mock('../post/ModalPost', () => {
  return {
    ModalPost: ({ postId, setIsOpen }) => (
      <div data-testid={`modal-${postId}`}>
        <button onClick={() => setIsOpen(false)}>Close Modal</button>
      </div>
    )
  };
});

// Mock de Global.url
jest.mock('../../helpers/Global', () => ({
  Global: {
    url: 'http://test-api.com/'
  }
}));

// ============================================================================
// HELPER PARA RENDERIZAR POSTS
// ============================================================================

/**
 * Esta función ayuda a renderizar el componente con todo lo necesario
 * (Router, mocks de hooks, etc). Es un patrón común para reutilizar código.
 */
const renderPosts = (authValue, profileValue) => {
  // Simular los hooks
  jest.spyOn(useAuthModule, 'default').mockReturnValue(authValue);
  jest.spyOn(useProfileModule, 'default').mockReturnValue(profileValue);

  return render(
    <BrowserRouter>
      <Posts />
    </BrowserRouter>
  );
};

// ============================================================================
// DATOS DE PRUEBA (FIXTURES)
// ============================================================================

const mockAuthUser = {
  _id: 'auth-user-123'
};

const mockProfileUser = {
  _id: 'profile-user-123',
  name: 'John Doe'
};

const mockPostsResponse = {
  status: 'Success',
  posts: {
    docs: [
      {
        _id: 'post-1',
        title: 'Mi primer post',
        content: 'Este es el contenido del primer post',
        image: 'image1.jpg',
        created_at: new Date('2024-01-15').toISOString()
      },
      {
        _id: 'post-2',
        title: 'Mi segundo post',
        content: 'Este es el contenido del segundo post',
        image: 'image2.jpg',
        created_at: new Date('2024-01-16').toISOString()
      }
    ],
    totalPages: 2 // Indica que hay más posts en la siguiente página
  }
};

// ============================================================================
// BLOQUE DESCRIBE
// ============================================================================

describe('Posts Component', () => {
  /**
   * beforeEach se ejecuta ANTES de CADA test
   * Es útil para limpiar y preparar el estado
   */
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
    localStorage.setItem('token', 'test-token-123');
    global.fetch.mockResolvedValue({
      json: async () => mockPostsResponse
    });
  });

  /**
   * afterEach se ejecuta DESPUÉS de CADA test
   * Es útil para limpiar recursos
   */
  afterEach(() => {
    jest.restoreAllMocks();
  });

  // ==========================================================================
  // TEST 1: RENDERIZADO BÁSICO
  // ==========================================================================

  /**
   * TEST 1: Verificar que el componente se renderiza sin errores
   *
   * ARRANGE: Preparamos los datos mock necesarios
   * ACT: Renderizamos el componente
   * ASSERT: Verificamos que se renderizó correctamente
   */
  it('debe renderizar el componente sin errores', () => {
    // ARRANGE
    const mockGetProfileData = jest.fn();
    const authValue = mockAuthUser;
    const profileValue = { ...mockProfileUser, getProfileData: mockGetProfileData };

    // ACT
    renderPosts(authValue, profileValue);

    // ASSERT
    const container = screen.getByRole('heading', { level: 3 }, { hidden: true }) ||
                     document.querySelector('.myposts-container');
    expect(container).toBeTruthy();
  });

  // ==========================================================================
  // TEST 2: CARGAR POSTS AL MONTAR EL COMPONENTE
  // ==========================================================================

  /**
   * TEST 2: Verifica que se llame a getProfileData cuando auth._id está disponible
   *
   * EXPLICACIÓN:
   * Los useEffect en Posts se ejecutan así:
   * 1. Cuando auth._id cambia → llama getProfileData()
   * 2. Cuando user._id cambia → llama getPosts()
   *
   * Este test verifica el primer useEffect
   */
  it('debe llamar a getProfileData cuando auth._id está disponible', async () => {
    // ARRANGE
    const mockGetProfileData = jest.fn();
    const authValue = mockAuthUser;
    const profileValue = { ...mockProfileUser, getProfileData: mockGetProfileData };

    // ACT
    renderPosts(authValue, profileValue);

    // ASSERT
    // waitFor espera a que la función se ejecute (útil para efectos async)
    await waitFor(() => {
      expect(mockGetProfileData).toHaveBeenCalled();
    });
  });

  // ==========================================================================
  // TEST 3: HACER FETCH DE POSTS
  // ==========================================================================

  /**
   * TEST 3: Verifica que se hace fetch a la URL correcta
   *
   * EXPLICACIÓN:
   * Cuando user._id está disponible, el componente llama getPosts()
   * Este test verifica que:
   * 1. Se hace fetch a la URL correcta
   * 2. Se incluye el token en los headers
   * 3. Se usa el método GET
   */
  it('debe hacer fetch de posts con la URL y headers correctos', async () => {
    // ARRANGE
    const mockGetProfileData = jest.fn();
    const authValue = mockAuthUser;
    const profileValue = { ...mockProfileUser, getProfileData: mockGetProfileData };

    // ACT
    renderPosts(authValue, profileValue);

    // ASSERT
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining(`post/user/${mockProfileUser._id}/1`),
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'test-token-123'
          }
        }
      );
    });
  });

  // ==========================================================================
  // TEST 4: RENDERIZAR POSTS OBTENIDOS
  // ==========================================================================

  /**
   * TEST 4: Verifica que los posts se renderizan en la pantalla
   *
   * EXPLICACIÓN:
   * Después de que fetch retorna datos, el componente:
   * 1. Actualiza el estado de posts
   * 2. Renderiza cada post con su título, contenido e imagen
   *
   * Este test verifica que el contenido está visible en el DOM
   */
  it('debe renderizar todos los posts obtenidos', async () => {
    // ARRANGE
    const mockGetProfileData = jest.fn();
    const authValue = mockAuthUser;
    const profileValue = { ...mockProfileUser, getProfileData: mockGetProfileData };

    // ACT
    renderPosts(authValue, profileValue);

    // ASSERT
    // screen.getByText busca un elemento por su contenido de texto
    await waitFor(() => {
      expect(screen.getByText('Mi primer post')).toBeInTheDocument();
      expect(screen.getByText('Mi segundo post')).toBeInTheDocument();
      expect(screen.getByText('Este es el contenido del primer post')).toBeInTheDocument();
    });
  });

  // ==========================================================================
  // TEST 5: RENDERIZAR IMÁGENES CON URL CORRECTA
  // ==========================================================================

  /**
   * TEST 5: Verifica que las imágenes se renderizan con la URL completa
   *
   * EXPLICACIÓN:
   * Las imágenes se construyen concatenando:
   * Global.url + 'post/postImage/' + post.image
   *
   * Este test verifica que se forma correctamente la URL
   */
  it('debe renderizar imágenes con URLs correctas', async () => {
    // ARRANGE
    const mockGetProfileData = jest.fn();
    const authValue = mockAuthUser;
    const profileValue = { ...mockProfileUser, getProfileData: mockGetProfileData };

    // ACT
    renderPosts(authValue, profileValue);

    // ASSERT
    await waitFor(() => {
      const images = screen.getAllByRole('img');
      expect(images[0]).toHaveAttribute(
        'src',
        'http://test-api.com/post/postImage/image1.jpg'
      );
      expect(images[1]).toHaveAttribute(
        'src',
        'http://test-api.com/post/postImage/image2.jpg'
      );
    });
  });

  // ==========================================================================
  // TEST 6: LINKS CON RUTAS CORRECTAS
  // ==========================================================================

  /**
   * TEST 6: Verifica que los links apunten a las rutas correctas
   *
   * EXPLICACIÓN:
   * Cada post tiene links a:
   * - '/blog/post/:id' → para ver el post completo
   * - '/blog/edit/:id' → para editar (solo si es el dueño)
   */
  it('debe mostrar links a los posts con rutas correctas', async () => {
    // ARRANGE
    const mockGetProfileData = jest.fn();
    const authValue = mockAuthUser;
    const profileValue = { ...mockProfileUser, getProfileData: mockGetProfileData };

    // ACT
    renderPosts(authValue, profileValue);

    // ASSERT
    await waitFor(() => {
      const viewMoreLinks = screen.getAllByText('View more');
      expect(viewMoreLinks[0]).toHaveAttribute('href', '/blog/post/post-1');
      expect(viewMoreLinks[1]).toHaveAttribute('href', '/blog/post/post-2');
    });
  });

  // ==========================================================================
  // TEST 7: BOTÓN EDIT SOLO PARA EL DUEÑO
  // ==========================================================================

  /**
   * TEST 7: Verifica que "Edit post" solo aparece si es el dueño
   *
   * EXPLICACIÓN:
   * En Posts.jsx hay una condición:
   * {auth._id === user._id && <Link>Edit post</Link>}
   *
   * Este test verifica que el botón NO aparece cuando NO eres el dueño
   */
  it('NO debe mostrar "Edit post" si no eres el dueño del post', async () => {
    // ARRANGE
    const mockGetProfileData = jest.fn();
    // Aquí creamos un usuario diferente al usuario autenticado
    const authValue = { _id: 'different-user' };
    const profileValue = { ...mockProfileUser, getProfileData: mockGetProfileData };

    // ACT
    renderPosts(authValue, profileValue);

    // ASSERT
    await waitFor(() => {
      // queryByText retorna null si no encuentra el elemento (diferente de getByText que lanza error)
      expect(screen.queryByText('Edit post')).not.toBeInTheDocument();
    });
  });

  // ==========================================================================
  // TEST 8: BOTÓN EDIT VISIBLE PARA EL DUEÑO
  // ==========================================================================

  /**
   * TEST 8: Verifica que "Edit post" SÍ aparece si eres el dueño
   *
   * EXPLICACIÓN:
   * Cuando auth._id === user._id, el botón debe estar visible
   */
  it('debe mostrar "Edit post" si eres el dueño del post', async () => {
    // ARRANGE
    const mockGetProfileData = jest.fn();
    // Ahora los IDs son iguales → eres el dueño
    const sameId = 'same-user-id';
    const authValue = { _id: sameId };
    const profileValue = { ...mockProfileUser, _id: sameId, getProfileData: mockGetProfileData };

    // ACT
    renderPosts(authValue, profileValue);

    // ASSERT
    await waitFor(() => {
      const editLinks = screen.getAllByText('Edit post');
      // Debe haber un "Edit post" por cada post
      expect(editLinks.length).toBe(2);
    });
  });

  // ==========================================================================
  // TEST 9: BOTÓN DELETE SIEMPRE VISIBLE
  // ==========================================================================

  /**
   * TEST 9: Verifica que "Delete post" siempre está visible
   *
   * EXPLICACIÓN:
   * A diferencia de "Edit post", el botón de eliminar no tiene condición
   * Debe aparecer en todos los casos
   */
  it('debe mostrar "Delete post" en todos los posts', async () => {
    // ARRANGE
    const mockGetProfileData = jest.fn();
    const authValue = mockAuthUser;
    const profileValue = { ...mockProfileUser, getProfileData: mockGetProfileData };

    // ACT
    renderPosts(authValue, profileValue);

    // ASSERT
    await waitFor(() => {
      const deleteButtons = screen.getAllByText('Delete post');
      expect(deleteButtons.length).toBe(2); // Uno por cada post
    });
  });

  // ==========================================================================
  // TEST 10: ABRIR MODAL AL HACER CLICK EN DELETE
  // ==========================================================================

  /**
   * TEST 10: Verifica que el modal se abre cuando haces click en "Delete"
   *
   * EXPLICACIÓN:
   * Cuando haces click en "Delete post":
   * 1. setIsOpen(true) es llamado
   * 2. El modal se renderiza (porque isOpen es true)
   * 3. El modal debe mostrar el postId correcto
   *
   * userEvent.click simula un click del usuario
   */
  it('debe abrir el modal cuando haces click en "Delete post"', async () => {
    // ARRANGE
    const mockGetProfileData = jest.fn();
    const authValue = mockAuthUser;
    const profileValue = { ...mockProfileUser, getProfileData: mockGetProfileData };

    // ACT
    renderPosts(authValue, profileValue);

    // Esperamos a que los posts se carguen
    await waitFor(() => {
      expect(screen.getByText('Mi primer post')).toBeInTheDocument();
    });

    // Hacemos click en el primer botón de delete
    const deleteButtons = screen.getAllByText('Delete post');
    await userEvent.click(deleteButtons[0]);

    // ASSERT
    // El modal debe estar en el documento
    await waitFor(() => {
      const modal = screen.getByTestId('modal-post-1');
      expect(modal).toBeInTheDocument();
    });
  });

  // ==========================================================================
  // TEST 11: BOTÓN "VER MÁS" VISIBLE CUANDO HAY MÁS POSTS
  // ==========================================================================

  /**
   * TEST 11: Verifica que el botón "Ver más" aparece cuando more === true
   *
   * EXPLICACIÓN:
   * En la respuesta del API, totalPages = 2
   * Esto significa que hay más posts en la siguiente página
   * El estado more debe ser true, y el botón debe aparecer
   *
   * En getPosts:
   * page < data.posts.totalPages ? setMore(true) : setMore(false);
   * 1 < 2 → true
   */
  it('debe mostrar botón "Ver más" cuando hay más posts', async () => {
    // ARRANGE
    const mockGetProfileData = jest.fn();
    const authValue = mockAuthUser;
    const profileValue = { ...mockProfileUser, getProfileData: mockGetProfileData };

    // ACT
    renderPosts(authValue, profileValue);

    // ASSERT
    await waitFor(() => {
      const verMasButton = screen.getByText('Ver más');
      expect(verMasButton).toBeInTheDocument();
      expect(verMasButton).toBeVisible();
    });
  });

  // ==========================================================================
  // TEST 12: BOTÓN "VER MÁS" OCULTO CUANDO NO HAY MÁS POSTS
  // ==========================================================================

  /**
   * TEST 12: Verifica que el botón "Ver más" desaparece cuando no hay más posts
   *
   * EXPLICACIÓN:
   * Si totalPages = 1 (última página)
   * 1 < 1 → false, el botón NO debe aparecer
   */
  it('NO debe mostrar botón "Ver más" cuando no hay más posts', async () => {
    // ARRANGE
    const mockGetProfileData = jest.fn();
    const authValue = mockAuthUser;
    const profileValue = { ...mockProfileUser, getProfileData: mockGetProfileData };

    // Modificamos la respuesta para indicar que es la última página
    global.fetch.mockResolvedValue({
      json: async () => ({
        status: 'Success',
        posts: {
          docs: mockPostsResponse.posts.docs,
          totalPages: 1 // Última página
        }
      })
    });

    // ACT
    renderPosts(authValue, profileValue);

    // ASSERT
    await waitFor(() => {
      expect(screen.queryByText('Ver más')).not.toBeInTheDocument();
    });
  });

  // ==========================================================================
  // TEST 13: CARGAR MÁS POSTS AL HACER CLICK EN "VER MÁS"
  // ==========================================================================

  /**
   * TEST 13: Verifica que al hacer click en "Ver más" se cargan más posts
   *
   * EXPLICACIÓN:
   * onClick={() => getPosts(page + 1)}
   * Cuando haces click, se llama getPosts con la página siguiente
   *
   * Este test verifica que:
   * 1. Se hace un nuevo fetch con page = 2
   * 2. Los nuevos posts se agregan a la lista existente
   */
  it('debe cargar más posts cuando haces click en "Ver más"', async () => {
    // ARRANGE
    const mockGetProfileData = jest.fn();
    const authValue = mockAuthUser;
    const profileValue = { ...mockProfileUser, getProfileData: mockGetProfileData };

    // Preparamos dos respuestas diferentes
    const response1 = {
      status: 'Success',
      posts: {
        docs: [mockPostsResponse.posts.docs[0]],
        totalPages: 2
      }
    };

    const response2 = {
      status: 'Success',
      posts: {
        docs: [mockPostsResponse.posts.docs[1]],
        totalPages: 2
      }
    };

    // Primera llamada retorna response1, segunda retorna response2
    global.fetch
      .mockResolvedValueOnce({ json: async () => response1 })
      .mockResolvedValueOnce({ json: async () => response2 });

    // ACT
    renderPosts(authValue, profileValue);

    // Esperamos a que el primer post se cargue
    await waitFor(() => {
      expect(screen.getByText('Mi primer post')).toBeInTheDocument();
    });

    // Hacemos click en "Ver más"
    const verMasButton = screen.getByText('Ver más');
    await userEvent.click(verMasButton);

    // ASSERT
    // Debería mostrar ambos posts
    await waitFor(() => {
      expect(screen.getByText('Mi segundo post')).toBeInTheDocument();
    });

    // Verificamos que fetch fue llamado dos veces (inicialmente y al hacer click)
    expect(global.fetch).toHaveBeenCalledTimes(2);
  });

  // ==========================================================================
  // TEST 14: MANEJO DE ERRORES DE FETCH
  // ==========================================================================

  /**
   * TEST 14: Verifica que el componente maneja errores de forma silenciosa
   *
   * EXPLICACIÓN:
   * En getPosts hay un try/catch que solo hace console.error
   * Este test verifica que si fetch falla, no se rompe el componente
   */
  it('debe manejar errores de fetch sin romper el componente', async () => {
    // ARRANGE
    const mockGetProfileData = jest.fn();
    const authValue = mockAuthUser;
    const profileValue = { ...mockProfileUser, getProfileData: mockGetProfileData };

    // Mock fetch para que lance un error
    global.fetch.mockRejectedValue(new Error('Network error'));

    // Mock console.error para verificar que se llamó
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

    // ACT
    renderPosts(authValue, profileValue);

    // ASSERT
    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith(
        'Error fetching posts:',
        expect.any(Error)
      );
    });

    consoleSpy.mockRestore();
  });

  // ==========================================================================
  // TEST 15: NO HACER FETCH SI USER._ID NO ESTÁ DISPONIBLE
  // ==========================================================================

  /**
   * TEST 15: Verifica que no se hace fetch si user._id es undefined
   *
   * EXPLICACIÓN:
   * En getPosts hay una validación:
   * if (!user?._id) return;
   *
   * Este test verifica que se respeta esta validación
   */
  it('NO debe hacer fetch si user._id no está disponible', async () => {
    // ARRANGE
    const mockGetProfileData = jest.fn();
    const authValue = mockAuthUser;
    // user sin _id
    const profileValue = { name: 'John', getProfileData: mockGetProfileData };

    // ACT
    renderPosts(authValue, profileValue);

    // ASSERT
    // Esperamos un poco para asegurar que no se hace fetch
    await waitFor(() => {
      expect(global.fetch).not.toHaveBeenCalled();
    }, { timeout: 1000 });
  });
});
