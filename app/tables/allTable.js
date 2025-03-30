import { StyleSheet } from 'react-native';

const globalStyles = StyleSheet.create({
    wrapper: {
        marginTop: 20,
        flex: 1,
        padding: 2,
        // justifyContent: "center",
        alignItems: "center",
    },
    title: {
        padding: 2,
        color: '#0F0B90',
        fontSize: 30,
        fontWeight: "bold",
    },
    table: {
        margin: 15,
    },
    tablehead: {
        flexDirection: 'row',
        backgroundColor: "#3b82f6",
        padding: 10,
    },
    headT: {
        color: "white",
        fontWeight: "bold",
    },
    tableData: {
        fontSize: 11,
        flexDirection: 'row',
        backgroundColor: "#b0b2b8",
        padding: 10,
    },
    valuesT: {
        fontSize: 14,
    },
});

export const getLeaderBoard = async (setData, setLoaded, action) => {
    try {
        const response = await fetch('https://devweb2024.cis.strath.ac.uk/~rnb22142/queries.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `action=${action}`
        });

        const json = await response.json();
        console.log(json);
        if(Array.isArray(json)){
            setData(json); // Store data
        }else{
            setData([])
        }
        setLoaded(true); // loaded
    } catch (error) {
        console.error("Error fetching leaderboard:", error);
    }
};

export default globalStyles;
