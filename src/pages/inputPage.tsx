import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, FlatList } from 'react-native';
import { Feather, AntDesign } from '@expo/vector-icons';


export default function InputPage() {
    const [soma, setSoma] = useState("");
    const [somadois, setSomadois] = useState("");

    function mostrarNaTela() {
        if (soma.trim() && somadois.trim()) { 
            setSoma("");
            setSomadois("");
        }
      }

    return (
        <View style={estilos.telaPrincipal}>
            <StatusBar style="light" />
            <Text style={estilos.tituloPagina}>Somar algo</Text>

            <View style={estilos.areaDeCadastro}>
                <TextInput
                    style={estilos.campoDeEntrada}
                    placeholder="digite algo"
                    value={soma}
                    onChangeText={setSoma}
                />
                <TextInput
                    style={estilos.campoDeEntrada}
                    placeholder="digite outro algo"
                    value={somadois}
                    onChangeText={setSomadois}
                />
                <TouchableOpacity style={estilos.botaoAdicionar} onPress={mostrarNaTela}>
                    <Text style={estilos.textoBotaoAdicionar}>somar algo</Text>
                </TouchableOpacity>
            </View>
            <Text>{soma}  {somadois}</Text>

        </View>
    );
}


const estilos = StyleSheet.create({
    telaPrincipal: {
        flex: 1,
        alignItems: 'center',
        padding: 16,
    },
    tituloPagina: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 16,
        textAlign: 'center',
    },
    areaDeCadastro: {
        width: "90%",
        alignItems: 'center',
        marginBottom: 16,
    },
    campoDeEntrada: {
        width: '100%',
        borderWidth: 1.5,
        borderColor: 'white',
        borderRadius: 8,
        paddingHorizontal: 10,
        height: 50,
        marginBottom: 10,
    },
    botaoAdicionar: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#002b5c',
        borderRadius: 8,
        width: '100%',
        height: 50,
        marginTop: 5,
    },
    textoBotaoAdicionar: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    }
})