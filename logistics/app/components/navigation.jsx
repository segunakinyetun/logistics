import { View, TextInput } from "react-native";


const Leftnavigation = ({icon, renderIcon, Onpress}) => {

    return(
        <View Onpress = {Onpress} style = {{ right : 200, alignItems : 'center', padding : 2, }}>

            {
                renderIcon && icon
            }
            
        </View>
    )
}
export default Leftnavigation; 