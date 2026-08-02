import React from "react";
import "./Home.css";
import Dosa from "../assets/Dosa.jpg";
import Biryani from "../assets/Biryani.avif";
import Burger from "../assets/Burger.avif";
import Lolipop from "../assets/ChickenLollipop.jpg";
import Dalbhat from "../assets/Dalbhat.jpg";
import Omlet from "../assets/EggOmlate.webp";
import idli from "../assets/idli.jpg";
import Khichdi from "../assets/Khicdi.webp";
import Misalpav from "../assets/MisalPav.webp";
import Modak from "../assets/Modak.jpeg";
import momos from "../assets/momos.jpg";
import Panner from "../assets/PaneerTikka.jpg";
import pizza from "../assets/Pizza.avif";
import poha from "../assets/poha.jpg";
import puranpoli from "../assets/puranpoli.jpg";
import Sandwich from "../assets/Sandwich.avif";
import Shira from "../assets/Shira.avif";
import Tea from "../assets/Tea.jpg";
import Uttapam from "../assets/uttapam.jpg";
import Vadapav from "../assets/Vadapav.webp";
import Card from "../Components/Card";

const Home = ({ cart, setCart }) => {
  let cardData = [
    {
      id: 1,
      name: "Dosa",
      img: Dosa,
      price: 80,
    },
    {
      id: 2,
      name: "Biryani",
      img: Biryani,
      price: 180,
    },

    {
      id: 3,
      name: "Burger",
      img: Burger,
      price: 90,
    },

    {
      id: 4,
      name: "Lolipop",
      img: Lolipop,
      price: 190,
    },
    {
      id: 5,
      name: "Dalbhat",
      img: Dalbhat,
      price: 100,
    },
    {
      id: 6,
      name: "Omlet",
      img: Omlet,
      price: 20,
    },
    {
      id: 7,
      name: "idli",
      img: idli,
      price: 50,
    },
    {
      id: 8,
      name: "Khichdi",
      img: Khichdi,
      price: 80,
    },
    {
      id: 9,
      name: "Misalpav",
      img: Misalpav,
      price: 150,
    },
    {
      id: 10,
      name: "momos",
      img: momos,
      price: 140,
    },
    {
      id: 11,
      name: "Panner",
      img: Panner,
      price: 80,
    },
    {
      id: 12,
      name: "pizza",
      img: pizza,
      price: 80,
    },
    {
      id: 13,
      name: "poha",
      img: poha,
      price: 80,
    },
    {
      id: 14,
      name: "puranpoli",
      img: puranpoli,
      price: 80,
    },
    {
      id: 15,
      name: "Sandwich",
      img: Sandwich,
      price: 80,
    },
    {
      id: 16,
      name: "Shira",
      img: Shira,
      price: 80,
    },
    {
      id: 17,
      name: "Tea",
      img: Tea,
      price: 80,
    },
    {
      id: 18,
      name: "Uttapam",
      img: Uttapam,
      price: 80,
    },
    {
      id: 19,
      name: "Modak",
      img: Modak,
      price: 80,
    },
    {
      id: 20,
      name: "Vadapav",
      img: Vadapav,
      price: 80,
    },
  ];

  return (
    <div>
      <Card cardData={cardData} cart={cart} setCart={setCart} />
    </div>
  );
};

export default Home;
