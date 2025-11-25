import { Image, StyleSheet, Text, View } from "react-native";

export function MainPage() { 
    return(
        <View style={styles.container}>
            <Image source={require('../../assets/cachorrinho.jpg')}
            style={{
                alignSelf: 'center'
            }}/>
            <Text style={styles.text}>cachorrinho fofinho bunitinho</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: { 
        marginTop: 100,
        alignSelf: 'center',
    },
    text: { 
        textAlign: 'center',
        marginTop: 20,
        fontSize: 24,
    }
})