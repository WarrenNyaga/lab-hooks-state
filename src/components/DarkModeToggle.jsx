import React from 'react'

const DarkModeToggle = ({ isDarkMode, onToggle }) => {
  // TODO: Implement dark mode toggle logic

  return (
    <button onClick={onToggle}>Toggle {isDarkMode ? 'Light' : 'Dark'} Mode</button>
  )
}

export default DarkModeToggle
