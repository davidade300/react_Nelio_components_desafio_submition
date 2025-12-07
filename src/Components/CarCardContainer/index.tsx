import CarCard from "../CarCard";
import "./styles.css";

export default function CarCardContainer() {
  return (
    <section id="cars" className="dsct-container">
      <h2>O que estão dizendo</h2>
      <div className="dsct-cars-container">
        <CarCard />
        <CarCard />
      </div>
    </section>
  );
}
