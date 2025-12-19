import React, { Children } from "react";
import { Text, TouchableOpacity } from "react-native";

export default function Button({style, onPress, disabled, Children}){
    return <TouchableOpacity style={style} disabled={disabled} onPress={onPress}>{Children}</TouchableOpacity>
}