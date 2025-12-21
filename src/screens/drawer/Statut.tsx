import React, {useState, useEffect} from "react";
import { View, Text, StyleSheet } from "react-native";
import Label from "../../components/common/Label";
import Icone from "../../components/common/Icon";
import Button from "../../components/common/Button";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Statut({navigation}){


const [userData, setUserData] = useState(null)


    async function InfosLogin(){
        setUserData(null)

        try{
        const data = await AsyncStorage.getItem('infosLogin')
        if (data){
            const infos = JSON.parse(data)
            setUserData(infos)
        }
        } catch(e){
        console.log('erreur recup info login')
        }
        
    }

    useEffect(()=>{
      InfosLogin()
    }, [])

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
        
                        <Label style={styles.titleMain} text={'Statut'} />
                    </View>
                </View>
            </View>
        
        {userData ? (
            <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                <Label text={'Information de connexion'} style={styles.infoMain} />
                <View>
                    <Label text={'Username'} style={styles.info} />
                    <View style={styles.label}>
                        <Label text={`${userData.username}`} style={styles.infol} />
                    </View>
                </View>

                <View>
                    <Label text={'mot de passe'} style={styles.info} />
                    <View style={styles.label}>
                        <Label text={`${userData.password}`} style={styles.infol} />
                    </View>
                </View>
            </View>
        ):(
            <Text>Erreur de chargement</Text>
        )}
        </>
    )
}

const styles = StyleSheet.create({
    icon:{
        position: 'absolute',
        right: 10,
        bottom: 15
    },
    infoMain:{
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        textDecorationLine: 'underline'
    },
    titleMain: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white'
  },
    info:{
        fontSize: 20,
        marginTop: 10,
        fontWeight: 'bold'
    },
    infol:{
        fontSize: 18,
        margin: 5
    },
    label:{
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 5,
        paddingHorizontal: 10,
        paddingVertical: 5,
        marginTop: 5,
        marginBottom: 10,
        width: 200,
        alignItems: 'center',
        backgroundColor: '#cbe5ffff'
    }
})