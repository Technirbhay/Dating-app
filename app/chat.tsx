import { useState } from "react";

import {
    SafeAreaView,
    View,
    Text,
    FlatList,
    TextInput,
    TouchableOpacity,
} from "react-native";

import COLORS from "../constants/colors";

export default function ChatScreen() {
    const [message, setMessage] = useState("");
    const [typing, setTyping] = useState(false);

    const [messages, setMessages] = useState([
        {
            id: "1",
            text: "Hey 👋",
            sender: "other",
            time: "10:30 AM",
        },

        {
            id: "2",
            text: "Hello 😄",
            sender: "me",
            time: "10:31 AM",
        },
    ]);

    const sendMessage = () => {
        if (!message.trim()) return;

        z
        setMessages((prev) => [...prev, newMessage]);

        const userMessage = message;

        setMessage("");

        setTyping(true);
        setTimeout(() => {
            const reply = {
                id: Date.now().toString(),
                text: `Reply to: ${userMessage}`,
                sender: "other",
            };

            setMessages((prev) => [...prev, reply]);
            setTyping(false);
        }, 1000);
    };

    return (
        <SafeAreaView
            style={{
                flex: 1,
                backgroundColor: COLORS.white,
            }}
        >
            {/* Header */}

            <View
                style={{
                    padding: 20,
                    borderBottomWidth: 1,
                    borderColor: COLORS.border,
                }}
            >
                <View>
                    <Text
                        style={{
                            fontSize: 24,
                            fontWeight: "bold",
                        }}
                    >
                        Priya ❤️
                    </Text>

                    <Text
                        style={{
                            color: "green",
                            marginTop: 4,
                        }}
                    >
                        Online
                    </Text>
                </View>
            </View>

            {/* Messages */}

            <FlatList
                data={messages}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{
                    padding: 20,
                }}
                renderItem={({ item }) => (
                    <View
                        style={{
                            alignSelf:
                                item.sender === "me"
                                    ? "flex-end"
                                    : "flex-start",

                            backgroundColor:
                                item.sender === "me"
                                    ? COLORS.primary
                                    : "#eee",

                            padding: 14,
                            borderRadius: 14,
                            marginBottom: 10,
                            maxWidth: "80%",
                            elevation: 2,
                        }}
                    >
                        <Text
                            style={{
                                color:
                                    item.sender === "me"
                                        ? COLORS.white
                                        : "#000",

                                fontSize: 16,
                            }}
                        >
                            {item.text}
                        </Text>
                    </View>
                )}
            />


            {typing && (
                <Text
                    style={{
                        marginLeft: 20,
                        marginBottom: 10,
                        color: COLORS.gray,
                    }}
                >
                    Priya is typing...
                </Text>
            )}
            {/* Input */}

            <View
                style={{
                    flexDirection: "row",
                    padding: 15,
                    borderTopWidth: 1,
                    borderColor: COLORS.border,
                }}
            >
                <TextInput
                    placeholder="Type message..."
                    value={message}
                    onChangeText={setMessage}
                    style={{
                        flex: 1,
                        borderWidth: 1,
                        borderColor: COLORS.border,
                        borderRadius: 10,
                        paddingHorizontal: 15,
                        height: 50,
                    }}
                />

                <TouchableOpacity
                    onPress={sendMessage}
                    style={{
                        marginLeft: 10,
                        backgroundColor: COLORS.primary,
                        justifyContent: "center",
                        alignItems: "center",
                        paddingHorizontal: 20,
                        borderRadius: 10,
                    }}
                >
                    <Text
                        style={{
                            color: COLORS.white,
                            fontWeight: "bold",
                        }}
                    >
                        Send
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}