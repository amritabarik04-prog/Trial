import { Component } from "react";

export default class MovieCards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(this.props);
        return<>
        <div>
            <img src={this.props.src} alt="" style={{width:"200px"}} />
            <h1>{this.props.title}</h1>
            <p>Description:{this.props.description}</p>
            <h3>Rating:{this.props.rating}</h3>
            <h3>🕛Duration:{this.props.duration}</h3>

      </div>
        </>
    }
}
