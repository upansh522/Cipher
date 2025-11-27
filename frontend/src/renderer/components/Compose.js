import React from 'react'

export default function Compose (props) {
  const { disabled, onChange, onKeyDown, ...inputProps } = props
  
  const handleChange = (e) => {
    console.log('Compose: onChange called', { value: e.target.value, disabled })
    if (onChange && !disabled) {
      onChange(e)
    }
  }
  
  const handleKeyDown = (e) => {
    console.log('Compose: onKeyDown called', { key: e.key, disabled })
    if (onKeyDown && !disabled) {
      onKeyDown(e)
    }
  }
  
  return (
    <div className='compose'>
      <div className='compose-input-area'>
        <input 
          type='text' 
          className='compose-input' 
          disabled={disabled}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          {...inputProps}
        />
        {!disabled && <div className='actions'>{props.rightitems}</div>}
      </div>
    </div>
  )
}
