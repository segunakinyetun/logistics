import {Text, Image, View, Button, TextInput, TouchableOpacity, onPress, Style,} from 'react-native';
import { SafeAreaView} from 'react-native-safe-area-context';
import {router} from "expo-router";

import Leftnavigation from '../components/navigation';
import AntDesign from '@expo/vector-icons/AntDesign';
import style from '../components/style';
import Mytextinput from '../components/textinputs';
import Custombutton  from '../components/button';


const   Create = () => {

    return (

        <SafeAreaView style = {style.container}>
            <TouchableOpacity>

             <Leftnavigation onPress = {() => {router.back()}} renderIcon icon = {<AntDesign name="left" size={24} color="black" />} style = {{borderWidth : 1, flexDirection : 'row', right : 20}} />

            </TouchableOpacity>

            <View>
                <Text style ={{fontSize : 20, marginTop : 80, paddingVertical : 20}}>
                Hello There
                </Text>
            </View>

            <View Style ={{marginTop : 10}}>
                <Text style ={{fontSize : 15, color: 'grey', marginVertical : .05}}>
                Welcome to GritLink Agro Logistics app. please fill your details to create an account
                </Text>
            </View>


            <View style = {{marginTop : 100}}>
                <Mytextinput/>
            </View>
            
            <View>
                <Custombutton onPress = {() =>  router.push('./create')} text = {'Continue'} buttonStyle={{ backgroundColor : 'purple', borderWidth : 5, borderColor : 'purple'}}/>
            </View>



        </SafeAreaView>

        
        
    )};

    export default Create;

