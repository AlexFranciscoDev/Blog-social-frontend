import React from 'react';
import { RiCloseLine } from 'react-icons/ri';
import '../../assets/css/modal.css';
import { Global } from '../../helpers/Global';
import useAuth from '../../hooks/useAuth';

export const ModalPost = ({ setIsOpen }) => {
    const { auth } = useAuth();
    const deletePost = async () => {
        console.log('deleting post');
        // const request = await fetch(Global.url + 'user/deleteUser', {
        //     method: 'DELETE',
        //     headers: {
        //         'Content-Type': 'application/json',
        //         Authorization: localStorage.getItem('token')
        //     }
        // });
        // const data = await request.json();
        // if (data.status === 'Success') {
        //     alert('User deleted successfully');
        //     localStorage.clear();
        //     window.location.reload();
        // }
    }
    
    return (
        <>
            <div className='darkBG' onClick={() => setIsOpen(false)} />
            <div className='centered'>
                <div className='modal'>
                    <div className='modalHeader'>
                        <h5 className='heading'>Dialog</h5>
                    </div>
                    <button className='closeBtn' onClick={() => setIsOpen(false)}>
                        <RiCloseLine style={{ marginBottom: '-3px' }} />
                    </button>
                    <div className='modalContent'>
                        Are you sure you want to delete this post?
                    </div>
                    <div className='modalActions'>
                        <div className='actionsContainer'>
                            <button className='deleteBtn' onClick={() => {setIsOpen(false); deletePost();} }>
                                Delete
                            </button>
                            <button className='cancelBtn' onClick={() => setIsOpen(false)}>
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}
