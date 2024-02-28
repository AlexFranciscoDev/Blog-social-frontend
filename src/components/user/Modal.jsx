import React from 'react';
import { RiCloseLine } from 'react-icons/ri';
import '../../assets/css/modal.css';

export const Modal = ({ setIsOpen }) => {
  return (
    <>
        <div className='darkBG' onClick={() => setIsOpen(false)} />
        <div className='centered'>
            <div className='modal'>
                <div className='modalHeader'>
                    <h5 className='heading'>Dialog</h5>
                </div>
                <button className='closeBtn' onClick={() => setIsOpen(false)}>
                    <RiCloseLine style={{ marginBottom: '-3px'}}/>
                </button>
                <div className='modalContent'>
                    Are you sure you want to delete this user?
                </div>
                <div className='modalActions'>
                    <div className='actionsContainer'>
                        <button className='deleteBtn' onClick={() => setIsOpen(false)}>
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
