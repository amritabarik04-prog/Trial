import { cloneElement, Component } from "react";
// import { hotelCards } from "../../data";
// import HotelCards from "./Component/cards/HotelCards"
export default class HotelCarts extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(this.props);
        return <>
        <div style={{ 
            width:"300px",
            boxShadow:"0px 0px 10px gray", 
            padding: "10px",
          borderRadius: "8px",
          textAlign:"center"}}>
            <h1>{this.props.title}</h1>
            <img src={this.props.src} style={{width:"300px"}}/>
            <p>{this.props.description}</p>
            <span>📍{this.props.location}</span>
            <strong>₹{this.props.price}</strong>
            <p>Rating:<span>{this.props.rating}</span></p>
            <p>amenities:{this.props.amenities}</p>
         </div>
     </>
    }
}
