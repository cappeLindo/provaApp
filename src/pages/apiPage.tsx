import axios from "axios";
import { Text, View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";

export function ApiPage() {
    const [fazendas, setFazendas] = useState<any[]>([]);

    function listarFazendas() {
        axios.get("https://apivacinacao.dev.vilhena.ifro.edu.br/proprietarios").then((resposta) => {
            setFazendas(resposta.data);
        });
    }

    
    return (
        <View>
            <TouchableOpacity style={styles.bottom} onPress={listarFazendas}>
                <Text style={{textAlign: 'center', color: 'white',}}>Clique aqui</Text>
            </TouchableOpacity>
            <ScrollView>
                {fazendas.map((item, index) => (
                    <View key={index} style={styles.container}>
                        <Text>Proprietário: {item.nome}</Text>
                        <Text>Telefone: {item.telefone}</Text>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignSelf: 'center',
        padding: 16,
        backgroundColor: '#fff',
        marginBottom: 20,
        marginTop: 20,
        width: '80%',
        borderRadius: 14,
    },
    bottom: { 
        alignSelf: 'center',
        padding: 16,
        backgroundColor: 'blue',
        marginBottom: 20,
        marginTop: 20,
        width: '80%',
        borderRadius: 14,
    }
});
