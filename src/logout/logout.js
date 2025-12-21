import React from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from "react-native";

export function Deconnexion(navigation){
    Alert.alert(
        "Déconnexion",
        "Êtes-vous sûr de vouloir vous déconnecter ?",
        [
            {
                text: "Annuler",
                style: "cancel"
            },
            {
                text: "Oui",
                onPress: () => {
                    AsyncStorage.clear();
                    navigation.replace('login'); 
                }
            }
        ],
        { cancelable: false }
    );
}