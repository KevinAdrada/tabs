import { useEffect } from "react";
import { useRouter, useSegments } from "expo-router";
import { View, ActivityIndicator } from "react-native";

export default function Index() {

    const segments = useSegments();
    const router = useRouter();

    const isAuthenticated = false;
    useEffect(() => {
        //si no esta autenticado ni en ningun grupo auth regirige a login
        if(!isAuthenticated && segment[0] !== '(auth)'){
            router.replace('/login');
        }else if(isAuthenticated && segments==='(auth)'){
            router.replace('/home');
        }
    },[isAuthenticated, segments]);
    return(
        <View style={{flex:1, justifyContent:'center', alignItems:'center', backgroundColor: '#0b0d14'}}>
            <ActivityIndicator size="large" color="#6c8cff"/>
        </View>
    )
}


