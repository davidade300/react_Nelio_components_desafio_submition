import "./styles.css"
import CarImg from "../../assets/Car.svg";


export default function CarCard(){

    return (
        <div className="CarCard">
          <img src={CarImg} alt="Car" />
          <p>Lorem ipsum dolor</p>
        </div>
    );

}