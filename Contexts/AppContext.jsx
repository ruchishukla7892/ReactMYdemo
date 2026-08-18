import { createContext } from "react"

 
// 1) ctreate a context
 export const GlobalContext=createContext()
  export function ApplicationContext({children})
 {
    const userName="Ruchi";
    const age =23;
    return(
        <>
        <GlobalContext.Provider value={{userName,age}}>
          {children}
        </GlobalContext.Provider>
        </>
    )
}