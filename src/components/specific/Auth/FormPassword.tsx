import React from "react";
import { View, StyleSheet } from "react-native";
import Label from "../../common/Label";
import Input from "../../common/Input";
import Icone from "../../common/Icon";


export default function FormPassword({value, onChangeText, onPress, nom, taille, couleur, secureTextEntry}){
    return(
        
            <View>
                <View style={styles.iconLeft}>
                    <Icone nom={'lock'} taille={24} couleur='blue' onPress={onPress} />
                </View>
                <View style={styles.containerFormName}>
                    <Label style={styles.titl} text={'Username'} />
                    <Input 
                        value={value}
                        onChangeText={onChangeText}
                        placeholder={"password"}
                        style={styles.input}
                        secureTextEntry={secureTextEntry}
                    />
                </View>
                <View style={styles.icon}>
                    <Icone nom={nom} taille={taille} couleur={couleur} onPress={onPress} />
                    
                </View>
            </View>
    )
}


const styles = StyleSheet.create({
    icon:{
        position: 'absolute',
        right: 10,
        bottom: 15
    },
    iconLeft:{
        position: 'absolute',
        left: 0,
        bottom: 0,
        borderTopLeftRadius: 10,
        borderBottomLeftRadius: 10,
        backgroundColor: '#cbe5ffff',
        padding: 13
    },
    title:{
        fontSize: 40,
        fontWeight: 'bold',
        textDecorationLine: 'underline',
        marginBottom: 10
        
    },
    message:{
        fontSize: 18,
        color: 'green',
        marginBottom: 10
    },

    error:{
        fontSize: 18,
        color: 'red',
        marginBottom: 10
    },

    containerForm:{
        borderWidth: 2,
        width: '80%',
        gap:20,
        paddingVertical:30,
        paddingHorizontal:30,
        borderRadius: 10,
        marginBottom: 10,
        borderColor: 'blue'
        
    },
    containerFormName:{
        position: 'relative'
    },

    titl:{
        fontSize: 20,
        fontWeight: 'semibold',
        marginBottom:5
    },

    input:{
        borderWidth:1,
        width: '100%',
        fontSize: 20,
        fontWeight: 'semibold',
        borderColor: 'gray',
        borderRadius: 10,
        paddingLeft: 50,
        paddingRight: 34,
        
    },

    button:{
        backgroundColor: 'blue',
        paddingVertical: 10,
        paddingHorizontal: 30,
        borderRadius: 5,
    },

    buttonTilte:{
        fontSize: 18,
        color:'white',
        fontWeight: 'bold'
    }

})