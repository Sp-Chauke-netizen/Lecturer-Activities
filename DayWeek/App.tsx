import React, { useState, JSX } from 'react';
import { StyleSheet, Text, TextInput, Button, SafeAreaView } from 'react-native';

export default function App(): JSX.Element {
  const [dayNumber, setDayNumber] = useState<string>('');
  const [dayName, setDayName] = useState<string>('');

  const handleGetDay = (): void => {
    const num = parseInt(dayNumber);

    switch(num){
      case 1:
        setDayName('Monday');
        break;
      case 2:
        setDayName('Tuesday');
        break;
      case 3:
        setDayName('Wednesday');
        break;
      case 4:
        setDayName('Thursday');
        break;
      case 5:
        setDayName('Friday');
        break;
      case 6:
        setDayName('Saturday');
        break;
      case 7:
        setDayName('Sunday');
        break;
      default:
        setDayName('That is an Invaild day Number Please enter 1-7');
        break;
    } 
    
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* */}
      <Text style={styles.title}>Day week Finder</Text>
    

    <TextInput
      style={styles.input}
      placeholder='Enter a number (1-7)'
      keyboardType='numeric'
      value={dayNumber}
      onChangeText={setDayNumber}
      maxLength={1}
    />

    <Button title="Find Day" onPress={handleGetDay}/>

    {/* */}
    {dayName !==''&& <Text style={styles.result}>{dayName}</Text>}
    </SafeAreaView>
  );
}

  //
  //
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems:'center',
      padding:20,
      backgroundColor:'#f5f5f5',
    },
    title:{
      fontSize:24,
      fontWeight:'bold',
      marginBottom:20,
      color: "#333",
   },
    input: {
      height:50,
    borderColor:'green',
      borderWidth:1,
    borderRadius:8,
      width:'80%',
      paddingHorizontal:10,
      marginBottom:20,
      textAlign:'center',
      fontSize:18,
    },
   result:{
      marginTop:20,
      fontSize:20,
      fontWeight:'600',
      color:'#007bff',
    },

  });


   
    

  

