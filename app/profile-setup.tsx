import { useState } from "react";
import { router } from "expo-router";
import * as ImagePicker from "expo-image-picker";

import {
    Image,
    TouchableOpacity,
} from "react-native";

import {
    View,
    Text,
    SafeAreaView,
    ScrollView,
} from "react-native";

import COLORS from "../constants/colors";

import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import GenderButton from "../components/GenderButton";
import InterestChip from "../components/InterestChip";

export default function ProfileSetupScreen() {
    const [name, setName] = useState("");
    const [bio, setBio] = useState("");
    const [city, setCity] = useState("");
    const [job, setJob] = useState("");
    const [gender, setGender] = useState("");
    const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
    const [image, setImage] = useState("");
    const [dob, setDob] = useState("");



    const calculateAge = (date: string) => {
        const birthYear =
            parseInt(date.split("/")[2]);

        const currentYear =
            new Date().getFullYear();

        return currentYear - birthYear;
    };

    const interests = [
        "Travel",
        "Music",
        "Gym",
        "Movies",
        "Photography",
        "Gaming",
    ];
    const toggleInterest = (interest: string) => {
        if (selectedInterests.includes(interest)) {
            setSelectedInterests(
                selectedInterests.filter(
                    (item) => item !== interest
                )
            );
        } else {
            setSelectedInterests([
                ...selectedInterests,
                interest,
            ]);
        }
    };

    const pickImage = async () => {
        const permission =
            await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permission.granted) {
            alert("Permission required");
            return;
        }

        const result =
            await ImagePicker.launchImageLibraryAsync({
                mediaTypes:
                    ImagePicker.MediaTypeOptions.Images,

                allowsEditing: true,
                aspect: [1, 1],
                quality: 1,
            });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };
    return (
        <SafeAreaView
            style={{
                flex: 1,
                backgroundColor: COLORS.white,
            }}
        >
            <ScrollView
                contentContainerStyle={{
                    padding: 20,
                }}
            >
                {/* Heading */}

                <Text
                    style={{
                        fontSize: 32,
                        fontWeight: "bold",
                        marginBottom: 10,
                    }}
                >
                    Setup Profile 👤
                </Text>

                <Text
                    style={{
                        fontSize: 16,
                        color: COLORS.gray,
                        marginBottom: 30,
                    }}
                >
                    Complete your dating profile
                </Text>

                <TouchableOpacity
                    onPress={pickImage}
                    style={{
                        alignSelf: "center",
                        marginBottom: 30,
                    }}
                >
                    {image ? (
                        <Image
                            source={{ uri: image }}
                            style={{
                                width: 120,
                                height: 120,
                                borderRadius: 60,
                            }}
                        />
                    ) : (
                        <View
                            style={{
                                width: 120,
                                height: 120,
                                borderRadius: 60,
                                backgroundColor: "#eee",
                                justifyContent: "center",
                                alignItems: "center",
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 16,
                                    color: COLORS.gray,
                                }}
                            >
                                Add Photo
                            </Text>
                        </View>
                    )}
                </TouchableOpacity>

                {/* Name */}

                <CustomInput
                    placeholder="Full Name"
                    value={name}
                    onChangeText={setName}
                />
                {/* D.O.B */}
                <CustomInput
                    placeholder="Date of Birth (DD/MM/YYYY)"
                    value={dob}
                    onChangeText={setDob}
                />

                {dob.length === 10 && (
                    <Text
                        style={{
                            marginBottom: 20,
                            color: COLORS.gray,
                        }}
                    >
                        Age: {calculateAge(dob)}
                    </Text>
                )}

                {/* Bio */}

                <CustomInput
                    placeholder="About You"
                    value={bio}
                    onChangeText={setBio}
                    multiline
                />

                {/* City */}

                <CustomInput
                    placeholder="City"
                    value={city}
                    onChangeText={setCity}
                />

                {/* Job */}

                <CustomInput
                    placeholder="Job Title"
                    value={job}
                    onChangeText={setJob}
                />
                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: "bold",
                        marginBottom: 15,
                        marginTop: 10,
                    }}
                >
                    Select Gender
                </Text>

                <GenderButton
                    title="Male"
                    selected={gender === "Male"}
                    onPress={() => setGender("Male")}
                />

                <GenderButton
                    title="Female"
                    selected={gender === "Female"}
                    onPress={() => setGender("Female")}
                />

                <GenderButton
                    title="Other"
                    selected={gender === "Other"}
                    onPress={() => setGender("Other")}
                />

                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: "bold",
                        marginTop: 20,
                        marginBottom: 15,
                    }}
                >
                    Your Interests
                </Text>

                <View
                    style={{
                        flexDirection: "row",
                        flexWrap: "wrap",
                    }}
                >
                    {interests.map((item) => (
                        <InterestChip
                            key={item}
                            title={item}
                            selected={selectedInterests.includes(item)}
                            onPress={() => toggleInterest(item)}
                        />
                    ))}
                </View>

                {/* Button */}

                <CustomButton
    title="Save Profile"
    onPress={() => {
        console.log({
            image,
            name,
            dob,
            age: calculateAge(dob),
            bio,
            city,
            job,
            gender,
            interests: selectedInterests,
        });

        router.replace("./(tabs)");
    }}
/>
            </ScrollView>
        </SafeAreaView>
    );
}