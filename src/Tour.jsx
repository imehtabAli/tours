import { useState } from "react";

const Tour = ({ id, name, info, image, price, removeTour }) => {
  const [readMore, setReadMore] = useState(false);

  return (
    <li>
      <h1>{name}</h1>
      <h2>{price}</h2>

      <p>
        {readMore ? info : info.substring(0, 50) + "..."}
        <button onClick={() => setReadMore(!readMore)}>
          {readMore ? "Show Less" : "Show More"}
        </button>
      </p>

      <img src={image} alt="" />
      <button onClick={() => removeTour(id)}>REMOVE</button>
    </li>
  );
};

export default Tour;