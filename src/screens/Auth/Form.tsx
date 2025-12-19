import React, {useState} from "react";
import { View, ActivityIndicator, Text,Modal, StyleSheet, TouchableOpacity, TextInput, Alert } from "react-native";
import FormUserName from "../../components/specific/Auth/FormUserName";
import FormPassword from "../../components/specific/Auth/FormPassword";
import Label from "../../components/common/Label";
import Button from "../../components/common/Button";


export default function Formulaire({navigation}){

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [show, setShow] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)


    function handleConnect(){
        setLoading(true)

        if(username !== 'admin' || password !== 'admin'){
            setError('Nom d\'utilisateur ou mot de passe incorrect')
            setLoading(false)
            return
        }

        if(username === 'admin' && password === 'admin'){
            setTimeout(()=> {
                setMessage('Connexion réussie')

            setUsername('')
            setPassword('')
            }, 1000)
            

            setTimeout(() => {
                setLoading(false)
            navigation.replace('content')
            }, 1500);
        }
    }

    return(

        <View style={{flex: 1, backgroundColor: '#cbe5ffff'}}>
            <View style={{ position:'absolute', borderRadius:50, height:'65%', bottom:0, width:'100%', justifyContent: 'center', gap:30, alignItems: 'center', backgroundColor: '#e8f2fcff'}}>
                <Label style={styles.title} text={'S\'identifier'} />

                {message && <Text style={styles.message}>{message}</Text>}
                {error && <Text style={styles.error}>{error}</Text>}

                <View style={styles.containerForm}>
                    
                    <FormUserName 
                        value={username}
                        onChangeText={(username)=> {setUsername(username), setMessage(''), setError('')}}
                        onPress={() => setShow(!show)}
                    />

                    <FormPassword 
                        value={password}
                        onChangeText={(password)=> {setPassword(password), setMessage(''), setError('')}}
                        secureTextEntry={!show}
                        nom={`${show ? 'eye' : 'eye-slash'}`}
                        taille={20}
                        couleur={'gray'}
                        onPress={() => setShow(!show)}
                    /> 

                </View>

                <Button 
                    style={styles.button} 
                    onPress={handleConnect}
                    disabled={!username.trim() || !password.trim() || loading}
                    Children={
                        <>
                            {loading ? (<ActivityIndicator color="#fff"/> 
                            ) : (

                                <Text style={styles.buttonTilte}>Connexion</Text>
                            )}
                        </>
                    }
                />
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
        fontSize: 15,
        color: 'green',
        marginBottom: 10
    },

    error:{
        fontSize: 15,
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