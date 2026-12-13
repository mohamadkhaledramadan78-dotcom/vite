import { Component } from "react";
import Students from './components/Students';
import HonorList from './components/HonorList';

class App extends  Component {

  state={
     data:[
       {id:1,name:"mouhamad",grate:45,isHonor:true},
        {id:2,name:"ahmad",grate:33,isHonor:true},
        {id:3,name:"omar",grate:77,isHonor:false},
        {id:4,name:"rtia",grate:99,isHonor:false},
        {id:5,name:"doummar",grate:88,isHonor:false}
      ]
  }
        render(){
            return(
                    <>
                    <HonorList AllData={this.state.data.filter(x=>x.isHonor==true)}/>
                    <Students AllData={this.state.data}/>
                     
                     </>
                   );
                 } 



}
export default App;