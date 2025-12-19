import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Label from "../../components/common/Label";
import Icone from "../../components/common/Icon";
import Button from "../../components/common/Button";
import Photo from "../../components/common/Image";

export default function Profile({navigation}){

    const photo=  'https://randomuser.me/api/portraits/men/11.jpg';

    return(
        <>
        <View style={{ backgroundColor: 'blue'}}>
            <View style={{ flexDirection: 'row', justifyContent: 'center', backgroundColor:'blue', paddingHorizontal: 10, paddingVertical:20, alignItems: 'center', marginTop: 50, }}>
                        <Button
                            onPress={() => navigation.goBack()} 
                            disabled={false}
                            style={{ position: 'absolute', top: 25, left: 22}}
                            Children={
                                <Icone nom={'arrow-left'} taille={25} couleur={'white'} onPress={null} />
                            }
                        />
                    
                    
                    <View>
        
                        <Label style={styles.titleMain} text={'Profil'} />
                    </View>
                </View>
            </View>
        
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <Text>Photo</Text>
            <View style={{marginTop: 20}}>
                <Photo 
                    source={{uri: photo}}
                    style={styles.photo}
                />
            </View>
        </View>
        </>
    )
}




const styles = StyleSheet.create({
    icon:{
        position: 'absolute',
        right: 10,
        bottom: 15
    },
    photo:{
        width: 300, height: 300, borderRadius: 150, borderWidth: 3, borderColor: 'blue'},
    titleMain: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white'
  }
})