
import { useState} from "react";



const Like = () => {
  const [liked, setLiked] = useState<boolean>(false);

  return (
    <button
    //   variant={liked ? "ok" : "primary"}
    //   size="sm"
      onClick={() => setLiked((prev) => !prev)}
    //   animation="fadeIn"
    //   hoverAnimation="jiggle"
    >
      {liked ? "Liked ❤️" : "Like 👍🏻"}
    </button>
  );
};

export default Like;