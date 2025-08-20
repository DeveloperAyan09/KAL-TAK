import React, { useContext } from 'react'
import ThemeContext from '../theme/ThemeContext'
import { Moon, Sun } from 'lucide-react'

const ThemeBtn = () => {
  
  
  const {dispatch, dark} = useContext(ThemeContext)

    const handleThemeSwitch = () => {
        dispatch({ type: "SWITCH_THEME" })
        localStorage.setItem("theme", JSON.stringify(dark ? false : true))
    }

    return (
    <button className={dark ? 'bg-teal-600 py-4 px-4 rounded-full text-white font-bold fixed bottom-10 left-10' : 'bg-black py-4 px-4 rounded-full text-white font-bold fixed bottom-10 left-10'} onClick={()=> dispatch({ type: "SWITCH_THEME"})}>
    {
        dark ? <Moon /> : <Sun />
    }
    </button>
  )
}

export default ThemeBtn
