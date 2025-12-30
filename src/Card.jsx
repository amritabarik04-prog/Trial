import { Component } from "react";
import HotelCards from "./components/cards/HotelCards";
import MovieCards from "./components/cards/MovieCards";
import FoodCards from "./components/cards/FoodCards";
import ProductCards from "./components/cards/ProductCards";
import { foodCards, hotelCards, movieCards, productCards } from "./data";

class Card extends Component {
  render() {
    return (
      <>
        {/* Hotels */}
        <div style={{ 
          display:"flex",
          justifyContent:"center",
          flexWrap:"wrap",
          width:"300px",
          gap:"20px",
          boxShadow:"0px 0px 10px gray",
           padding: "10px",
          borderRadius: "8px",
          textAlign:"center"
        }}>
          {hotelCards.map(card => (
            <HotelCards
              key={card.id}
              title={card.title}
              src={card.imgSrc}
              description={card.description}
              price={card.pricePerNight}
              rating={card.rating}
              location={card.location}
              amenities={card.amenities}
            />
          ))}
        </div>

        {/* Movies */}
        <div style={{
          height: "50vw",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-evenly",
          border: "5px solid black",
          gap: "30px",
          marginTop: "25px"
        }}>
          {movieCards.map(movie => (
            <MovieCards
              key={movie.id}
              src={movie.imgSrc}
              title={movie.title}
              description={movie.description}
              genre={movie.genre}
              release={movie.releaseYear}
              rating={movie.rating}
              duration={movie.duration}
            />
          ))}
        </div>

        {/* Food */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-evenly",
          border: "5px solid black",
          gap: "30px",
          marginTop: "25px"
        }}>
          {foodCards.map(food => (
            <FoodCards
              key={food.id}
              src={food.imgSrc}
              title={food.title}
              description={food.description}
              category={food.category}
              rating={food.rating}
              isVeg={food.isVeg}
            />
          ))}
        </div>

        {/* Products */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-evenly",
          border: "5px solid black",
          gap: "30px",
          marginTop: "25px"
          }}>
          {productCards.map(product => (
            <ProductCards
              key={product.id}
              src={product.imgSrc}
              title={product.title}
              description={product.description}
              price={product.price}
              rating={product.rating}
              brand={product.brand}
            />
          ))}
        </div>
      </>
    );
  }
}

export default Card;
