import React from "react";
import { FlatList, View, StyleSheet } from "react-native";

// import Post and Separator functional component from Post.js file. 
import { Post, Separator } from "../utils/Post";

const HomeScreen = () => {

  // this is an array to store the feed. feed is the current array containing 3 post objects for now. I will use setFeed to update the feed later on. 
  // the data from feed corresponds to Post component's properties from Post.js file. 
  const [feed, setFeed] = React.useState([
    {
      _id: "1",
      user: {
        name: "User #1",
        username: "userNumOne",
      },
      isLiked: false,
    },
    {
      _id: "2",
      user: {
        name: "User #2",
        username: "userNumTwo",
      },
      isLiked: true,
    },
        {
      _id: "3",
      user: {
        name: "User #3",
        username: "userNumThree",
      },
      isLiked: false,
    },
  ]);

  return (
    <FlatList
      data={feed}
      // each item is one post from feed array. 
      renderItem={({ item }) => (
        // each item's properties are matched with the Post component's properties.
        <Post
          _id={item._id}
          user={item.user}
          isLiked={item.isLiked}

          // in Post component, when you tap on heart icon, it calls onLikePost(_id)
          // this triggers setFeed to update the feed array.
          // feed.map() creates a new array to use. Inside map, ...post makes a new object with the same post. 
          // ...post makes a new object with the same data. Then isLiked property is toggled. This updated object is returned. 
          onLikePost={(_id) =>
            setFeed(() => {
              return feed.map((post) => {
                if (post._id === _id) {
                  return { ...post, isLiked: !post.isLiked };
                }

                return post;
              });
            })
          }

        />
      )}

      // between each post, render a Separator component. 
      ItemSeparatorComponent={() => <Separator />}

      // Tell React Native which post changed using item.id
      keyExtractor={(item) => item._id}

      // add an empty space at the bottom of the list. 
      ListFooterComponent={<View style={styles.footer} />}
    />
  );
};

const styles = StyleSheet.create({
  footer: {
    flex: 1, 
    marginBottom: 50,

  }
});

export default HomeScreen;