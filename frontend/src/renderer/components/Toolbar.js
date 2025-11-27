import React from 'react'

export function ToolbarButton (props) {
  const { icon, onClick, ...restProps } = props
  const handleClick = (e) => {
    console.log('ToolbarButton: Clicked', { icon, hasOnClick: !!onClick })
    if (onClick) {
      onClick(e)
    }
  }
  return (
    <i 
      className={`toolbar-button ${icon}`} 
      onClick={handleClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
      {...restProps}
    />
  )
}

export default function Toolbar (props) {
  const { title, leftItems, rightItems } = props
  return (
    <div className='toolbar'>
      <div className='left-items'>{leftItems}</div>
      {title && <h1 className='toolbar-title'>{title}</h1>}
      {rightItems && <div className='right-items'>{rightItems}</div>}
    </div>
  )
}
