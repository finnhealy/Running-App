import React, {useContext, useEffect, useState} from 'react';
import { StyleSheet, Text, View, Button, StatusBar, TextInput, FlatList, Animated, Easing } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import {GlobalContext} from "../GlobalContext";


const DATA = [
    { id: '1', title: 'Remember to eat your 5 a day' },
    { id: '2', title: 'Relax your neck and shoulders while running' },
    { id: '3', title: 'Create and follow a training plan' },
    { id: '4', title: 'oranges are good' },
    { id: '5', title: 'Grapes explode when microwaved' },
    { id: '6', title: 'Drink around 3 Litres of water a day' },
    { id: '7', title: 'Running during rain burns more calories ' },
    { id: '8', title: 'Berries are one of the best superfoods' },
    { id: '9', title: 'Start with small distances' },
    { id: '10', title: 'Running up hills help build endurance' },
    { id: '11', title: 'Eggs are a great way to start your day' },
    { id: '12', title: 'Do not consume alcohol before running' },
    { id: '13', title: 'Larger strides will help build speed' },
    { id: '14', title: 'Join a club' },
    { id: '15', title: 'Specialised running shoes are a good help' },
    { id: '16', title: 'Have a goal in mind like run 5K' },
    { id: '17', title: 'Vary your runs' },
    { id: '18', title: 'Know your limits' },
    { id: '19', title: 'Try running while hungry' },
    { id: '20', title: 'Remember to have resting days' }
];



const Tips = () => {
    const [availableItems, setAvailableItems] = useState([...DATA]);
    const [selectedItems, setSelectedItems] = useState([]);
    const fadeAnim = useState(new Animated.Value(1))[0]; // animation value starting at full opacity
    const {lightDarkMode} = useContext(GlobalContext); // loads wether the user is in light or dark mode from the context file
    let backgroundColor = lightDarkMode === "Dark" ? "#1f2a36" : "#fff" // options for the colors depending on the mode (applied inline as variables cant be used in stylesheets)
    let tipsBackgroundColor = lightDarkMode === "Dark" ? "#2c3e50" : "#f5f5f5";

    const Item = ({ title }) => (

        <View style={[styles.item, {backgroundColor : tipsBackgroundColor }]}>
            <Text style={styles.title}>{title}</Text>
        </View>
    );


    const fadeOut = () => {
        return new Promise(resolve => {
            Animated.timing(fadeAnim, {
                toValue: 0,
                duration: 500,
                useNativeDriver: true,
                easing: Easing.out(Easing.ease),
            }).start(resolve); // wait until fade out is done
        });
    };


    const fadeIn = () => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
            easing: Easing.in(Easing.ease),
        }).start();
    };

    const handleNext = async () => {
        await fadeOut(); // fade out before switching

        if (availableItems.length < 5) {
            setAvailableItems([...DATA]); // Reset if fewer than 5 items remain
        }

        const shuffled = availableItems.sort(() => 0.5 - Math.random());   //https://stackoverflow.com/questions/66753737/generate-a-random-series-from-array
        const newSelection = shuffled.slice(0, 4);
        setSelectedItems(newSelection);
        setAvailableItems(prev => prev.filter(item => !newSelection.includes(item))); // Remove shown items f

        fadeIn(); // fade in new tips
    };

    useEffect(() => {
        handleNext(); //random items on first load

        const interval = setInterval(() =>{ //starts the interval
            handleNext()
        },9000);
        return  () => clearInterval(interval); //stops it
    }, []);

    return (
        <SafeAreaView style={[styles.container, {backgroundColor : backgroundColor}]}>
            <View style={styles.header}>
                <Text style={styles.text}>Fitness App Tips</Text>
            </View>

            <View style={styles.middle}>
                <Animated.View style={{ opacity: fadeAnim, width: '100%'}}>
                    <FlatList  //https://reactnative.dev/docs/flatlist?
                        data={selectedItems}
                        renderItem={({ item }) => <Item title={item.title} />}
                        keyExtractor={item => item.id + item.title}
                    />
                </Animated.View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        fontSize: 24,
        fontWeight: "bold",
    },
    header: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 24,
        fontWeight: "bold",
    },

    item: {
        color: "dodgerblue",
        fontSize: 24,
        fontWeight: "bold",
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        padding: 16,
        marginVertical: 8,
        marginHorizontal: 16,
        borderRadius: 12,
        elevation:4

    },
    title: {
        fontSize: 32,
        color: "dodgerblue",
        textAlign: 'center',
        fontWeight: 'bold',
    },

    text: {
        color: "#0b5edc",
        fontSize: 24,
        fontWeight: "bold",
        alignItems: 'center',
        width: '48%',
        textAlign: 'center',
    },
    middle: {
        flex: 4,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },

});

export default Tips;
