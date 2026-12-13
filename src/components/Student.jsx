import {Component} from 'react';
class Student extends Component{
    
        btnstyle={width:"100px"};
        namestyle={margin:"10px",fontZise:"10px",paddingLeft:"10px"};
        gratestyle={marginLeft:"10px"}
        removeSpan={color:"red",paddingLeft:"10px", fontWeight:'bold',marginLeft:"10px",textDecoration:"underline"}
    

    render(){
        return(
            <div>
          
        <span style={this.btnstyle}>{this.props.id}</span>
        <button style={this.namestyle}>{this.props.name}</button>
        <span style={this.gratestyle}> <span> grate= {this.props.grate}</span></span>
        <span style={this.removeSpan} onClick={()=>{this.props.oneclikRemove()}}>X</span>
    </div>
        )
    }

}
export default Student;