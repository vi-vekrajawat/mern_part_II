import MyButton from "@/app-example/components/MyButton"
import { Link, useRouter } from "expo-router"
import { Text, View } from "react-native"

const Index = () => {
const router = useRouter()
  const onContinue =()=>{
    router.navigate("/login")

  }
  return (
  <View style={{justifyContent:"center",alignItems:"center", marginTop:10}}>
    <MyButton title={"Continue"} onpress={onContinue}></MyButton>
  </View>
  )
}


export default Index