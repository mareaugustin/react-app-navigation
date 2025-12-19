import React from "react";
import { Text, TextInput } from "react-native";

export default function Input({value, placeholder, onChangeText, secureTextEntry, style}){
    return <TextInput 
                value={value}
                placeholder={placeholder}
                onChangeText={onChangeText}
                secureTextEntry={secureTextEntry}
                style={style}
            />
}