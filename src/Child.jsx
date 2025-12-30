import { Component } from "react";
export default class Child extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(this.props);
       return (
       <div>
        {/* <p>Ename is {this.props.ename} age is{this.props.age}</p> */}
        <p>Ename is{this.props.ename} age is{this.props.age} is married{this.props.ismarried} having skills{this.props.skills[1]} she lives in {this.props.empaddress.street}{this.props.empdata()}</p>
       </div>

       )
    }
}
