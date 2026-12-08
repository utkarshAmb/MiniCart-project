import Carousel from 'react-bootstrap/Carousel';

export default function Hero() {
  return (
    <section className="hero container-xl">
      <Carousel id="heroCarousel" interval={5000} indicators controls>
        <Carousel.Item>
          <img src="./carousel_1.jpg" alt="Welcome to MiniStore" />
        </Carousel.Item>
        <Carousel.Item>
          <img src="./carousel_2.jpg" alt="Built with React, CSS, and Bootstrap" />
        </Carousel.Item>
      </Carousel>
    </section>
  );
}
