import React, {useState} from "react";
import { View , TouchableOpacity, ActivityIndicator, TextInput, Text, StyleSheet} from "react-native";
import AjoutInput from "../../components/specific/home/AjoutInput";
import Button from "../../components/common/Button";
import Label from "../../components/common/Label";
import Icone from "../../components/common/Icon";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AjouterEtudiant({route, navigation}){

    const[nom, setNom] = useState("");
    const[prenom, setPrenom] = useState("");
    const[age, setAge] = useState("");
    const[filiere, setFiliere] = useState("");
    const[genre, setGenre] = useState("");
    const[message, setMessage] = useState("");
    const[error, setError] = useState("");
    const[loading, setLoading] = useState(false);


    async function handleAdd(){
        setLoading(true)

        const etudiant = {
            id: Date.now().toString(),
            nom, 
            prenom, 
            age, 
            filiere, 
            genre
        }
        
        route.params.Ajouter(etudiant); 


        setTimeout(()=>{
        setMessage('Ajout réussi')
        setNom('')
        setPrenom('')
        setAge('')
        setFiliere('')
        setGenre('')
        }, 1000)
        

        setTimeout(() => {
            setLoading(false)
            navigation.goBack();
        }, 1300);
    }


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
        
                        <Label style={styles.titleMain} text={'Ajout'} />
                    </View>
                </View>
            </View>
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <View  style={styles.containerForm}>
            
                {message && <Text style={styles.message}>{message}</Text>}
                {error && <Text style={styles.error}>{error}</Text>}


                <AjoutInput 
                    value={nom}
                    text={'Nom'}
                    onChangeText={(nom)=> {setNom(nom), setMessage(''), setError('')}}
                    placeholder={'nom'}
                />

                <AjoutInput 
                    value={prenom}
                    text={'Prénom'}
                    onChangeText={(prenom)=> {setPrenom(prenom), setMessage(''), setError('')}}
                    placeholder={'prenom'}
                />

                <AjoutInput 
                    text={'Âge'}
                    value={age}
                    onChangeText={(age)=> {setAge(age), setMessage(''), setError('')}}
                    placeholder={'âge'}
                />

                <AjoutInput 
                    text={'Filière'}
                    value={filiere}
                    onChangeText={(filiere)=> {setFiliere(filiere), setMessage(''), setError('')}}
                    placeholder={'filière'}
                />

                <AjoutInput 
                    text={'Genre'}
                    value={genre}
                    onChangeText={(genre)=> {setGenre(genre), setMessage(''), setError('')}}
                    placeholder={'genre'}
                />
                

                <Button 
                    style={styles.button} 
                    onPress={handleAdd}
                    disabled={!nom.trim() || !prenom.trim() || !age.trim() || !filiere.trim() || !genre.trim() || loading}
                    Children={
                        <>
                            {loading ? (<ActivityIndicator color="#fff"/> 
                            ) : (

                                <Text style={styles.buttonTilte}>Enregistrer</Text>
                            )}
                        </>
                    }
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
    titleMain: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white'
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
        marginBottom: 10,
        textAlign: 'center'
    },

    error:{
        fontSize: 18,
        color: 'red',
        marginBottom: 10,
        textAlign: 'center'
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