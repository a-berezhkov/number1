import { useState } from "react"

function useAAA(type) {
  const [bublic, setBublic] = useState(type)



  return [bublic, setBublic]
}

export default useAAA




 const [bublic, setBublic] =   useAAA("курглый")