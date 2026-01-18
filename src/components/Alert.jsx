import PropTypes from 'prop-types'
import React from 'react'

const Alert = ({children, onClose}) => {
  return (
    <div className='alert alert-primary alert-dismissible' onClick={onClose}>
    {children}
    <button 
    type="button" 
    className="btn-close" 
    data-bs-dismiss="alert" 
    aria-label="Close">
    </button>
    </div>
  )
}

Alert.propTypes = {
    children: PropTypes.string,
    onClose: PropTypes.func
}
export default Alert