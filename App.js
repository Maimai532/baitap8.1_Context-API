import React, {createContext, useState, useContext} from "react";
import {View, Text, TextInput, TouchableOpacity, StyleSheet} from "react-native";
import {NavigationContainer} from "@react-navigation/native";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";

const AuthContext = createContext();
function LoginScreen(){
  const {signIn} = useContext(AuthContext);
  return(
    <View style={styles.container}>

      <Text style={styles.title}>Sign In</Text>

      <Text style={styles.label}>Email ID</Text>
      <TextInput
        placeholder="Enter your email here!"
        style={styles.input}
      />

      <Text style={styles.label}>Password</Text>
      <TextInput
        placeholder="Enter your password here!"
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={signIn}>
        <Text style={styles.buttonText}>Sign In</Text>
      </TouchableOpacity>

      <Text style={styles.link}>For got password?</Text>
    </View>
  )
}

function ExplorerScreen(){
  return(
    <View style={styles.center}>

      <Text style={styles.pageTitle}>Explorer</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Pizza</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Burger</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Steak</Text>
      </View>

    </View>
  )
}

function AccountScreen(){

  const {signOut} = useContext(AuthContext);

  return(
    <View style={styles.center}>
      <View style={styles.profileHeader}></View>
      <Text style={styles.name}>Hung Nguyen</Text>
      <Text style={styles.job}>Mobile developer</Text>
      <TouchableOpacity style={styles.button} onPress={signOut}>
        <Text style={styles.buttonText}>Sign Out</Text>
      </TouchableOpacity>

    </View>
  )
}
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeTabs(){
  return(
    <Tab.Navigator>
      <Tab.Screen name="Explorer" component={ExplorerScreen}/>
      <Tab.Screen name="Account" component={AccountScreen}/>
    </Tab.Navigator>
  )
}


export default function App(){
  const [userToken, setUserToken] = useState(null);
  const authContext = {
    signIn: () => {
      setUserToken("token");
    },
    signOut: () => {
      setUserToken(null);
    }
  };
  return(
    <AuthContext.Provider value={authContext}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{headerShown:false}}>
          {userToken == null ? (
            <Stack.Screen name="Login" component={LoginScreen}/>
          ) : (
            <Stack.Screen name="Home" component={HomeTabs}/>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </AuthContext.Provider>

  )
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"center",
    padding:25,
    backgroundColor:"#fff"
  },

  title:{
    fontSize:28,
    fontWeight:"bold",
    marginBottom:30,
    textAlign:"center"
  },

  label:{
    fontSize:14,
    marginBottom:5
  },

  input:{
    borderWidth:1,
    borderColor:"#ddd",
    borderRadius:6,
    padding:10,
    marginBottom:15
  },

  button:{
    backgroundColor:"#FFA500",
    padding:14,
    borderRadius:6,
    alignItems:"center",
    marginTop:10
  },

  buttonText:{
    color:"#fff",
    fontWeight:"bold"
  },

  link:{
    color:"#FFA500",
    textAlign:"right",
    marginTop:10
  },

  center:{
    flex:1,
    alignItems:"center",
    paddingTop:40
  },

  pageTitle:{
    fontSize:24,
    fontWeight:"bold",
    marginBottom:20
  },

  card:{
    width:"90%",
    padding:20,
    backgroundColor:"#f2f2f2",
    borderRadius:10,
    marginBottom:10
  },

  cardTitle:{
    fontSize:18
  },

  profileHeader:{
    width:"100%",
    height:120,
    backgroundColor:"#1EA7D7",
    marginBottom:20
  },

  name:{
    fontSize:22,
    fontWeight:"bold"
  },

  job:{
    color:"gray",
    marginBottom:20
  }

});