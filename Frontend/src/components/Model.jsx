import React from 'react'

const model = ({onClose}) => {
  return (
    <div>
       <div onClick={onClose}>
      <dialog open>this is dialog</dialog>
    </div>
    </div>
  )
}

export default model
