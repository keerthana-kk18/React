import React, { useState } from 'react'
import Themecontext from './Themecontextt';

const Themeproviderr = ({children}) => {
    const[theme,settheme]=useState('bg-white');

    let toggle=()=>{
        settheme(theme=='bg-white'?'bg-black':'bg-white')
    }

  return (
    <div>
        <Themecontext.Provider value={{theme,toggle}}>
            {children}
        </Themecontext.Provider>

    </div>
  )
}

export default Themeproviderr