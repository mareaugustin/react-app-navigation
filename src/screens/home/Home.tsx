import React, { useState, useEffect } from "react";
import { View, FlatList, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Image, Alert } from "react-native";
import Button from "../../components/common/Button";
import Label from "../../components/common/Label";
import Liste from "../../components/specific/home/Liste";
import Icone from "../../components/common/Icon";
// import Icon from 'react-native-vector-icons/FontAwesome'
import AsyncStorage from "@react-native-async-storage/async-storage";



export default function Home({ navigation }) {

const [tasks, setTasks] = useState([])
const [userData, setUserData] = useState(null)
const [loading, setLoading] = useState(true)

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


  async function ChargerListe() {
    setLoading(true);
    try {
      const data = await AsyncStorage.getItem('list');
      if (data) {
        setTasks(JSON.parse(data));
      }
    } catch (e) {
      console.log('Erreur chargement de la liste des étudiants');
    } finally {
      setLoading(false);
    }
  }

    useEffect(()=>{
      InfosLogin()
      ChargerListe();
    }, [])

  useEffect(() => {
    AsyncStorage.setItem('list',JSON.stringify(tasks));
    console.log(tasks)
  }, [tasks]);


  function Ajouter(etudiant){
    setTasks([...tasks, {...etudiant}]);
  }

    function handleDelete(id) {
        Alert.alert(
            'Confirmation',
            'Voulez-vous vraiment supprimer ?',
            [
            {
                text: 'Non',
                style: 'cancel',
            },
            {
                text: 'Oui',
                onPress: () => {
                setTasks(tasks.filter(task => task.id !== id));
                },
                style: 'destructive',
            },
            ],
            { cancelable: true }
        );
    }; 


  return (
    <>
    <View style={{ backgroundColor: 'blue'}}>
    <View style={{ flexDirection: 'row', justifyContent: 'center', backgroundColor:'blue', paddingHorizontal: 10, paddingVertical:20, alignItems: 'center', marginTop: 50, }}>
            <Button
                onPress={() => navigation.openDrawer()} 
                disabled={false}
                style={{ position: 'absolute', top: 25, left: 22}}
                Children={
                    <Icone nom={'bars'} taille={25} couleur={'white'} onPress={null} />
                }
            />
            
            
            <View>

                <Label style={styles.titleMain} 
                  text={
                    <>
                    
                      {userData ? (
                        
                        <>
                          <Label 
                            style={null}
                            text={
                              <> 
                                Bienvenu {userData.username} !
                              </>
                            }
                          />
                        </>
                      ):(
                        <Label style={null} text={'Bienvenu !'} />
                      )}
                    </>
                  } 
                />
            </View>
        </View>
    </View>
   
    <View style={styles.container}>



        <View style={styles.mainContainer}>
            <Label style={styles.title} text={'Liste des étudiants'} />

            <Button 
                onPress={() => navigation.navigate('add-student', { Ajouter})} 
                style={styles.button}
                disabled={false}
                Children={
                    
                    <Icone nom={'plus'} taille={20} couleur={'white'} onPress={null} /> 
                }
            />

            

            
        </View>

      
      { tasks.length === 0 ? (
        <Label text={'Aucun étudiant ajouté pour le moment.'} style={styles.vide} />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => 
              <Liste item={item} onPress={() => handleDelete(item.id)}/>
          }
        />
      )}
    </View>
     </>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    position: 'relative'
  },

  loading:{
    flex:1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeContainer:{
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5
  },
  welcome:{
    fontStyle: 'italic',
    color: 'gray',
    fontSize: 20,
    marginBottom: 15,
    textAlign: 'center'
  },

  vide:{
    flex:1,
    alignItems: 'center',
    justifyContent: 'center',
    fontStyle: 'italic',
    color: 'gray',
    fontSize: 18,
    textAlign: 'center'
  },

  mainContainer:{
    marginBottom: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    
  }, 

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  titleMain: {
    fontSize: 24,
    textAlign: 'center',
    fontStyle: 'italic',
    color: 'white'
  },
  button: {
    padding: 12,
    backgroundColor: 'blue',
    width:50,
    borderRadius: 5,
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    fontSize: 16
  },
 
  cardContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 12,
        marginHorizontal: 10,
        marginVertical: 6,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    contentContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        height: 70,
    },
    photo: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 2,
        borderColor: '#4a90e2',
        marginRight: 12,
    },
    textContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    nameContainer: {
        marginBottom: 4,
    },
    nameText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    ageContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f0f7ff',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 12,
        alignSelf: 'flex-start',
    },
    ageLabel: {
        fontSize: 12,
        color: '#4a90e2',
        fontWeight: '500',
    },
    ageValue: {
        fontSize: 13,
        fontWeight: '600',
        color: '#2c3e50',
    },
    deleteButton: {
        backgroundColor: '#f70000ff',
        padding: 6,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 8,
    },
    deleteIcon: {
        fontSize: 16,
    },
});
