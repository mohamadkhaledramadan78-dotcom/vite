import {Component} from 'react';
import Student from './Student';



class Students extends Component{
  state={
       data:this.props.AllData


  }
 RemoveStudent=(e)=>{
        if(confirm(`are you sure to be remove ${e.name}`)==true){

          //  alert(this.state.data.length);
           // this.state.data=this.state.data.filter(x=>x.id !=e.id)
           this.setState({
            data: this.state.data.filter(x=>x.id != e.id)

           })
              // alert(this.state.data.length);
      }
        }
       
   render(){ 
 return(
        <>
            <h3>All students</h3>{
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
    )
  }


}
export default Students;
