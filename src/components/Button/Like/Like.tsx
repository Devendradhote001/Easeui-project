import { useState } from "react";
import { Button } from "../Button";

const Like = () => {
  const [liked, setLiked] = useState(false);

  return (
    <Button
      variant={liked ? "ok" : "primary"}
      size="sm"
      onClick={() => setLiked((prev) => !prev)}
      animation="fadeIn"
      hoverAnimation="jiggle"
    >
      {liked ? "Liked ❤️" : "Like 👍🏻"}
    </Button>
  );
};

export default Like;