import Swiper from "react-native-deck-swiper";

import {
    SafeAreaView,
    View,
    Text,
    Image,
} from "react-native";

const users = [
    {
        id: 1,
        name: "Priya",
        age: 22,
        city: "Delhi",

        image:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    },

    {
        id: 2,
        name: "Anjali",
        age: 24,
        city: "Mumbai",

        image:
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
    },

    {
        id: 3,
        name: "Sneha",
        age: 21,
        city: "Pune",

        image:
            "https://images.unsplash.com/photo-1517841905240-472988babdf9",
    },
];

export default function HomeTab() {
    return (
        <SafeAreaView
            style={{
                flex: 1,
                backgroundColor: "#fff",
            }}
        >
            <View
                style={{
                    flex: 1,
                    marginTop: 40,
                }}
            >
                <Swiper
                    cards={users}
                    renderCard={(card) => {
                        if (!card) {
                            return (
                                <View>
                                    <Text
                                        style={{
                                            fontSize: 24,
                                            fontWeight: "bold",
                                            textAlign: "center",
                                            marginTop: 100,
                                        }}
                                    >
                                        No More Profiles 😴
                                    </Text>
                                </View>
                            );

                        }

                        return (
                            <View
                                style={{
                                    flex: 1,
                                    borderRadius: 20,
                                    backgroundColor: "#fff",
                                    overflow: "hidden",
                                    elevation: 5,
                                    shadowColor: "#000",
                                    shadowOpacity: 0.1,
                                    shadowRadius: 10,
                                }}
                            >
                                <Image
                                    source={{
                                        uri: card.image,
                                    }}
                                    style={{
                                        width: "100%",
                                        height: "70%",
                                    }}


                                />

                                <View
                                    style={{
                                        padding: 20,
                                    }}
                                >
                                    <Text
                                        style={{
                                            fontSize: 24,
                                            fontWeight: "bold",
                                        }}
                                    >
                                        {card.name}, {card.age}
                                    </Text>

                                    <Text
                                        style={{
                                            fontSize: 18,
                                            color: "gray",
                                            marginTop: 5,
                                        }}
                                    >
                                        📍 {card.city}
                                    </Text>
                                </View>
                            </View>
                        );
                    }}
                    stackSize={3}
                    cardIndex={0}
                    backgroundColor="white"
                    infinite={false}
                    animateCardOpacity
                    verticalSwipe={false}


                    onSwipedLeft={(cardIndex) => {
                        console.log(
                            "Disliked:",
                            users[cardIndex].name
                        );
                    }}

                    onSwipedRight={(cardIndex) => {
                        console.log(
                            "Liked:",
                            users[cardIndex].name
                        );
                    }}
                />
            </View>
        </SafeAreaView>
    );
}