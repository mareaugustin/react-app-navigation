import React from "react";
import Label from "../../common/Label";
import Button from "../../common/Button";
import { View, Image, StyleSheet } from "react-native";
import Icone from "../../common/Icon";



export default function Liste({item, onPress}){

    const photo=  'https://randomuser.me/api/portraits/men/11.jpg';

    return (
        <View style={styles.cardContainer}>
            <View style={styles.contentContainer}>
                <Image source={{ uri: photo }} style={styles.photo}/>
                
                <View style={styles.textContainer}>
                    <View style={styles.nameContainer}>
                        <Label style={styles.nameText}
                            text={`${item.nom} ${item.prenom}`}
                        />
                    </View>

                    <View style={styles.ageContainer}>
                        <Label style={styles.ageLabel} text={'Filiere: '} />
                        <Label style={styles.ageValue}
                            text={`${item.filiere}`}
                        />
                    </View>
                    
                    <View style={styles.ageContainer}>
                            <View style={{ flexDirection: 'row'}}>
                            <Label style={styles.ageLabel} text={'Genre: '} />
                            <Label style={styles.ageValue}
                                text={`${item.genre}`}
                            />
                        </View>
                        <View style={{flexDirection: 'row', marginLeft: 10, marginTop: 2}}>
                            <Label style={styles.ageLabel} text={'Âge: '}  />
                            <Label style={styles.ageValue}
                                text={`${item.age} ans`}
                            />
                        </View>
                        
                    </View>
                    
                    
                </View>
            </View>

            <Button 
                onPress={onPress} 
                style={styles.deleteButton}
                disabled={false}
                Children={
                    
                    <Label style={styles.deleteIcon} text={
                        <> 
                        <Icone nom={'trash'} taille={20} couleur={'white'} onPress={null} />
                        </> 
                    } />
                }
            />
        </View>
    )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  mainContainer:{
    marginBottom: 25
  }, 

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  button: {
    marginTop: 20,
    padding: 12,
    backgroundColor: 'blue',
    borderRadius: 8,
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