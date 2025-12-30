import { Component } from "react";
//import Child from "./Child"
import Card from "./Card";
import DefaultProps from "./DefaultProps";
//import cardDetails from "./data";
class App extends Component{
  render(){
    return  <>
    {/* <Child ename="Amrita" age={21} />
    <Child ename="sarmila" age={20} />
    <Child ename="Deepika" age={25} />
    <Child 
            ename="Dolly" 
            age={18} 
            ismarried={true}  
            vegitarian={null} 
            skills={["java","Python"]}
            empaddress={{area:"KPHB",street:"BrandFactory"}}
            empdata={function(){console.log("hello")}}
    /> */}
    {/* <Card imgsrc="https://media.istockphoto.com/id/485371557/photo/twilight-at-spirit-island.jpg?s=612x612&w=0&k=20&c=FSGliJ4EKFP70Yjpzso0HfRR4WwflC6GKfl4F3Hj7fk=" 
    imgAlt="card-1"
    title="Himalaya"
    description="Peace,Serinity"/>

    <Card imgsrc="https://www.fotoviva.co.uk/wp-content/uploads/2016/11/derwent-water-framed-print.jpg" 
    imgAlt="Card-1"
    title="Bridge"
    description="For communication"/> */}
    {/* <Card imgsrc={cardDetails[0].imgsrc}
    imgAlt={cardDetails[0].imgAlt}
    title={cardDetails[0].title}
    description={cardDetails[0].description}
    />

    <Card imgsrc={cardDetails[1].imgsrc}
    imgAlt={cardDetails[1].imgAlt}
    title={cardDetails[1].title}
    description={cardDetails[1].description}
    />

    <Card imgsrc={cardDetails[2].imgsrc}
    imgAlt={cardDetails[2].imgAlt}
    title={cardDetails[2].title}
    description={cardDetails[2].description}
    /> */}
    {/* { 
    cardDetails.map(res =>
      <Card imgsrc={res.imgsrc} imgAlt={res.imgAlt} title={res.title} description={res.description}/>
    )} */}
   {/* <Card/> */}
   <DefaultProps mobileNumber={327636523625} userName="Prince"/>
    </>
  }
}
export default App;