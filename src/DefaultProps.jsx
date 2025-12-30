import { Component } from "react";

export default class DefaultProps extends Component{
    constructor(props){
        super(props);
    }
    static defaultProps={
        email:"prince@123gmail.com",
        gender:"Male"
    }
    render(){
        console.log(this.props);
        return <div>{this.props.gender}</div>
    }
}