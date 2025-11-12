import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import LottieView from "lottie-react-native"; // import Lottie. This allows playing animated vector graphics. 

export const Post = ({ // define functional component that takes the props. These props will be called in HomeScreen.js file. 
  _id, // unique id of the post. 
  user = {}, // user object in array that has 'name' and 'username' variables. 
  isLiked = false, // boolean value that says whether the post is liked or not. 
  onLikePost = () => { },
}) => {
  const animation = React.useRef(null); // refers to a React object with a property called .current. It starts as a null value, but it will store the Lottie object. 
  const isFirstRun = React.useRef(true); // this object tracks whether it's the first time showing the heart. 

  React.useEffect(() => {
    if (isFirstRun.current) { // if this is the first time rendering the heart, if the post is liked, just show the full heart, without animation. If the post is not liked, just show an empty heart.
      if (isLiked) {
        animation.current.play(66, 66);
      } else {
        animation.current.play(19, 19);
      }
      isFirstRun.current = false;
    } else if (isLiked) { //if this is NOT the first time running the heart animation, if the post's liked, play animation frames 19 to 50. If the post's not liked, play animation frames 0 to 19. 
      animation.current.play(19, 50);
    } else {
      animation.current.play(0, 19);
    }
  }, [isLiked]); // dependency is isLiked value. That is, this effect runs only whenever isLiked changes. 

  return (
    <TouchableOpacity>
      <View style={[styles.row]}>
        <View style={styles.container}>

          {/* header that stores 'name' and 'username' */}
          <View style={styles.header}>
            <Text style={styles.textName}>{user.name}</Text>
            <Text style={styles.textUsername}>{user.username}</Text>
          </View>

          {/* depending on the isLike status, the post content changes. */}
          <Text style={styles.textPost}>
            {isLiked
              ? "This post is already liked. Tap on the heart to unlike this post."
              : "This post is not liked yet. Tap on the heart to like this post."}
          </Text>


          <View style={styles.actions}>
            {/* when this button containing animation is pressed, onLikePost runs for a post with certain _id. This function is passed to HomeScreen.js */}
            <TouchableOpacity
              onPress={() => {
                onLikePost(_id);
              }}
            >
              {/* https://lottiefiles.com/free-animation/like-animation-AzgnFcV28V */}
              {/* When this LottieView shows on screen, animation variable will store its reference. */}
              <LottieView
                ref={animation}
                style={styles.heartLottie}
                source={require("../utils/like.json")}
                autoPlay={false}
                loop={false}
              />
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </TouchableOpacity>
  );
};

// create a line between posts.
export const Separator = () => (
  <View style={styles.separator} />
);

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    padding: 10,
    flexWrap: "wrap",
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  textName: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#222222",
  },
  textUsername: {
    fontSize: 15,
    marginLeft: 5,
    color: "#4f5153",
  },
  textPost: {
    fontSize: 15,
    color: "#4f5153",
  },
  actions: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 200,
  },
  heart: {
    width: 200,
    height: 200,
    tintColor: "#6e7f8d",
  },
  heartFilled: {
    tintColor: "#df245e",
  },
  heartLottie: {
    width: 200,
    height: 200,
  },

  separator: {
    height: 1,
    flex: 1,
    backgroundColor: "#e6ecf0"
  }

});