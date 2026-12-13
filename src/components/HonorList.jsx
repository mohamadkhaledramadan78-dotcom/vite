import {Component} from 'react';
import Student from './Student';
import NoData from './NoData';

class Students extends Component{
  
  state={
    title:'honor List has 2 students',
    data:this.props.AllData
   
}
      RemoveStudent=(e)=>{
        if(confirm(`are you sure to be remove ${e.name}`)==true){

            alert(this.state.data.length);
           // this.state.data=this.state.data.filter(x=>x.id !=e.id)
           this.setState({
            data: this.state.data.filter(x=>x.id != e.id)

           },
         ()=>{
          this.setState({
            title: `honor List has ${this.state.data.length} students`
          })
         }
          )
             
      }
        }
                

render(){ 
  if(this.state.data.length == 0){
    return <NoData/>;

  }else{
 return(
       <>
       
            <h3>{this.state.title}</h3>{
              this.state.data.map(
                (e)=>{
                  return(
                   <Student key={e.id} 
                  id={e.id}
                  name={e.name}
                  grate={e.grate}
                  oneclikRemove={()=>{this.RemoveStudent(e)}}
                     ></Student>
                    
                  )
                }

              )
            }

        
        </>
    );
  }
  }


}
export default Students;
