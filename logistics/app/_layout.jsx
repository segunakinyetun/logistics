import {Stack}  from "expo-router";
import Splash from "./splash";
import { useEffect, useState } from "react";


export default function RootLayout() {

  return ( 
<Stack screenOptions = {{headerShown: false}}>

<Stack.Screen options={{headerShown :'false'}} name = "(auth)"/>
<Stack.Screen options={{headerShown :'false'}} name = "index"/>

</Stack>

  )
}
