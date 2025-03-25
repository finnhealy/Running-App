import React, {useEffect, useState } from 'react';
import { StyleSheet, Text, View, Button, StatusBar, TextInput, FlatList, Animated, Easing } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";


const DATA = [
    { id: '1', title: 'loose weight fat shit' },
    { id: '2', title: 'its good to really water when yeah yeah' },
    { id: '3', title: 'remember to run' },
    { id: '4', title: 'oranges are good' },
    { id: '5', title: 'run 5km now pussy' },
    { id: '6', title: 'being overweight bad' },
    { id: '7', title: 'test' },
    { id: '8', title: 'gimp' },
    { id: '9', title: 'Naa' },
    { id: '10', title: 'wit' },
    { id: '11', title: 'loose ' },
    { id: '12', title: 'eat your' },
    { id: '13', title: 'remember ' },
    { id: '14', title: 'oranges ' },
    { id: '15', title: 'run 5km ' },
    { id: '16', title: 'being ' },
    { id: '17', title: 'test2' },
    { id: '18', title: 'gimp2' },
    { id: '19', title: 'Naa2' },
    { id: '20', title: 'wit2' }
];

const Item = ({ title }) => (
    <View style={styles.item}>
        <Text style={styles.title}>{title}</Text>
    </View>
);

const Tips = () => {
    const [availableItems, setAvailableItems] = useState([...DATA]);
    const [selectedItems, setSelectedItems] = useState([]);
    const fadeAnim = useState(new Animated.Value(1))[0]; // animation value starting at full opacity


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

        if (availableItems.length < 6) {
            setAvailableItems([...DATA]); // Reset if fewer than 5 items remain
        }

        const shuffled = availableItems.sort(() => 0.5 - Math.random());   //https://stackoverflow.com/questions/66753737/generate-a-random-series-from-array
        const newSelection = shuffled.slice(0, 5);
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
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.text}>Fitness App Tips</Text>
            </View>

            <View style={styles.middle}>
                <Animated.View style={{ opacity: fadeAnim, width: '100%' }}>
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
        backgroundColor: '#fff',
        alignItems: 'center',
        fontSize: 24,
        fontWeight: "bold",
    },
    header: {
        flex: 1,
        backgroundColor: '#fff',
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
