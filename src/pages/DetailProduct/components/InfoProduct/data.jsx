import payment1 from "@icons/images/payment1.jpeg";
import payment2 from "@icons/images/payment2.jpeg";
import payment3 from "@icons/images/payment3.jpeg";
import payment4 from "@icons/images/payment4.jpeg";
import payment5 from "@icons/images/payment5.jpeg";
import payment6 from "@icons/images/payment6.jpeg";
import Additional from "../Additional/Additional";
import Review from "../Review/Review";
const data = [
  {
    id: 1,
    img: payment1,
  },
  {
    id: 2,
    img: payment2,
  },
  {
    id: 3,
    img: payment3,
  },
  {
    id: 4,
    img: payment4,
  },
  {
    id: 5,
    img: payment5,
  },
  {
    id: 6,
    img: payment6,
  },
];

const dataAccordion = [
  {
    id: 1,
    title: "ADDITIONAL INFORMATION",
    content: <Additional />,
  },
  {
    id: 2,
    title: "REVIEWS (0)",
    content: <Review />,
  },
];

export { dataAccordion, data };
