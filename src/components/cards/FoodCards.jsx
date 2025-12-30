import { Component } from "react";

export default class FoodCads extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(this.props);
        return<>
        <div id="container">
            <img src={this.props.src} alt="" style={{width:"200px"}} />
            <h1>{this.props.title}</h1>
            <p>{this.props.description}</p>
            <h2>category:{this.props.category}</h2>
            <h3>Rating:{this.props.rating}</h3>
            <h5>{this.props.isVeg ? "🟩veg" : "🟥nonveg"}</h5>
      </div>
        </>
    }
}
