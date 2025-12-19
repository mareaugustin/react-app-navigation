import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Label from "../../components/common/Label";


export default function Statistiques(){
    return(
        <>
        <View style={{ backgroundColor: 'blue'}}>
            <View style={{ flexDirection: 'row', justifyContent: 'center', backgroundColor:'blue', paddingHorizontal: 10, paddingVertical:20, alignItems: 'center', marginTop: 50, }}>
                    
                    <View>
        
                        <Label style={styles.titleMain} text={'Statistiques'} />
                    </View>
                </View>
            </View>
            
        <View style={styles.mainContainer}>
            <Text>Statistiques</Text>
        </View>
        </>
    )
}


const styles = StyleSheet.create({
    mainContainer:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    titleMain: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white'
  },
})