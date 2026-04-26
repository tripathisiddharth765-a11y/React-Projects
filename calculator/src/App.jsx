import Component_head from "./components/component_head"
import Component_main from "./components/component_main"
import Component_bottom from "./components/component_bottom"
import  "./components/main.css"
import  "./components/head.css"
import  "./components/bottom.css"





function App() {

  return (
         <div>
          <Component_head />
          <Component_main />
          <Component_bottom />
         </div>
  )
}

export default App
