import { View, Text, TextInput } from 'react-native'
import React from 'react'
import MyButton from '@/app-example/components/MyButton'
import { useRouter } from 'expo-router'
import { Image } from 'expo-image'

const Login = () => {
  const router = useRouter()
  const onLogin = ()=>{
    router.navigate("/signUp")

  }
  return (
    <View style={{flex:1,marginTop:30,justifyContent:"center",alignItems:"center"}}>
         <Image
        source={require("../assets/images/vivek.jpg")} 
        style={{ width: 200, height: 200 }} 
      />
      <TextInput placeholder='Enter Email' onChangeText={(e)=>console.log(e)} style={{fontSize:20,borderWidth:1,marginTop:10,paddingHorizontal:20,borderRadius:10,height:50,width:300}}></TextInput>
      <TextInput placeholder='Enter Password' style={{fontSize:20,borderWidth:1,marginTop:5,height:50,paddingHorizontal:20,borderRadius:10,width:300}}></TextInput>
      <MyButton title={"Login"} onpress={onLogin}></MyButton>
    </View>
  )
}

export default Login