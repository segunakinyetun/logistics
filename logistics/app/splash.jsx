import { SafeAreaView } from "react-native-safe-area-context"
import { Image, View, Text, Button, TextInput, TouchableOpacity, onPress, Style } from "react-native";
import Custombutton from "./components/button";


const Splash = ( ) => {
    return (
<SafeAreaView>
   <View>
        <Image source= { require ('../assets/images/logistictrucks.jpg')} />
   </View>

   <View>
        <Text> GritLink Logistics</Text>
   </View>

   <Custombutton buttonStyle = {{marginTop : 10, borderWidth : 5, borderColor : 'purple'}} text = {'Next'} textStyle= {{color: 'purple',}}/>

      
</SafeAreaView>
    )
}

export default Splash;
