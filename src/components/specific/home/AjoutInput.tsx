import React from "react";
import { View, StyleSheet } from "react-native";
import Label from "../../common/Label";
import Input from "../../common/Input";
import Icone from "../../common/Icon";


export default function AjoutInput({value, text , placeholder,onChangeText}){
    return(
        <View style={styles.containerFormName}>
            
                <Label style={styles.titl} text={text} />
                <Input 
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    style={styles.input}
                    secureTextEntry={false}
                />
        </View>
    )
}


const styles = StyleSheet.create({
    icon:{
        position: 'absolute',
        right: 10,
        bottom: 15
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
        width: '80%',
        gap:20,
        borderRadius: 10,
        marginBottom: 10,
        borderColor: 'blue'
        
    },
    containerFormName:{
        position: 'relative'
    },

    titl:{
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom:5
    },

    input:{
        borderWidth:1,
        width: '100%',
        fontSize: 18,
        fontWeight: 'semibold',
        borderColor: 'gray',
        borderRadius: 10,
        padding:10
    },

    button:{
        marginTop: 20,
        padding: 10,
        backgroundColor: 'blue',
        borderRadius: 10,
        alignItems: 'center'
    },
    buttonTilte:{
        color: 'white',
        fontSize: 18,
    }
})