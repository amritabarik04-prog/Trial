import { Component } from "react";

export default class ProductCards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(this.props);
        return <>
        <div>
            <img src={this.props.src} style={{width:"300px"}}/>
            <h1>{this.props.title}</h1>
            <p>{this.props.description}</p>
            <h3>Brand:{this.props.brand}</h3>
            <strong>₹{this.props.price}</strong>
            <p>Rating:<span>{this.props.rating}</span></p>
        </div>
     </>
    }
}
