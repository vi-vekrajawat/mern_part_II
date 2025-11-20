import React, { Suspense } from "react"
import UseCallBack from "./hooks/UseCallBack"
import UseMemo from "./hooks/UseMemo"
import LazyLoading from "./hooks/LazyLoading"
const Checking = React.lazy(()=>import("./hooks/LazyLoading"))
function App(){
  return<>
  <div>
    <h1>My App</h1>
    <Suspense fallback={<div>Loading........</div>}>
      <Checking/>
    </Suspense>
  </div>
  {/* <UseMemo/> */}
  {/* <UseCallBack/> */}
  
  </>
}
export default App