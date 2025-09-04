
import './App.css'
import {Ban} from 'lucide-react';
import Alert from './components/ui/Alert/alert'

function App() {

  return (
    <>
      <div style={{margin: "2rem"}}>

        <Alert  
        type = {"alert-default"}  
        icon={<Ban size={20}/>} 
        title={"Something Went Wrong"}
        description={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod repellendus atque sint cupiditate aliquid, porro possimus ullam error minima adipisci!"}
        />
        
        <Alert  
        type = {"alert-info"}  
        icon={<Ban size={20}/>} 
        title={"Something Went Wrong"}>
          <div>
             Lorem ipsum dolor <a href='/'>sit amet consectetur adipisicing elit</a>. Quod repellendus atque sint <strong>cupiditate</strong> aliquid, porro possimus ullam error minima adipisci! 
          </div>
          
        </Alert>
        <Alert  
        type = {"alert-warning"}  
        icon={<Ban size={20}/>} 
        title={"Something Went Wrong"}
        description={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod repellendus atque sint cupiditate aliquid, porro possimus ullam error minima adipisci!"}
        />

        <Alert  
        type = {"alert-error"}  
        icon={<Ban size={20}/>} 
        title={"Something Went Wrong"}
        description={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod repellendus atque sint cupiditate aliquid, porro possimus ullam error minima adipisci!"}
        />

        <Alert  
        type = {"alert-success"}  
        icon={<Ban size={20}/>} 
        title={"Something Went Wrong"}
        description={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod repellendus atque sint cupiditate aliquid, porro possimus ullam error minima adipisci!"}
        />
      </div>
    </>
  )
}

export default App
