import { View, Text, TextInput } from 'react-native'
import React from 'react'
import MyButton from '@/app-example/components/MyButton'
import { useRouter } from 'expo-router'

const SignUp = () => {
  const router = useRouter()
  const onRagister = () =>{
    router.navigate("/login")
  }
  return (
    <View style={{flex:1,justifyContent:"center",alignItems:"center"}}>
      <Text style={{fontSize:30,marginBottom:10}}>SignUp</Text>
      <View style={{borderWidth:1,paddingHorizontal:20}}>
      <TextInput placeholder='Enter Name ' style={{height:50,paddingHorizontal:50,borderWidth:1,width:300,borderRadius:10,marginTop:5}}></TextInput>
      <TextInput placeholder='Enter Email' style={{height:50,paddingHorizontal:50,borderWidth:1,width:300,marginTop:10,borderRadius:10}}></TextInput>
      <TextInput placeholder='Enter Password' style={{height:50,paddingHorizontal:50,borderWidth:1,width:300,marginTop:10, borderRadius:10}}></TextInput>
      <MyButton title={"Ragister"} onpress={onRagister}></MyButton>
    </View>
    </View>
  )
}

export default SignUp