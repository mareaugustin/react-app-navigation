import React from "react";
import Icon from 'react-native-vector-icons/FontAwesome'

export default function Icone({nom, taille, couleur, onPress}){
    return <Icon name={nom} size={taille} color={couleur} onPress={onPress} />
}