import React from 'react'

export const useForm = (target) => {
    const value = 'valor';
    const prueba = () => {
        return 'reciebiendo target';
    }
    return {
        value,
        prueba
    }
}
