import { createDrawerNavigator } from "@react-navigation/drawer";
import React from "react";
import Dashboard from "../../screen/dashboard/Dashboard";
import { useDispatch, useSelector } from "react-redux";
import { StyleSheet, Text, TouchableWithoutFeedback, View } from "react-native";
import CustomDrawerButton from "../../components/customs/CustomDrawerButton";
import CustomDrawerContent from "../../components/customs/CustomDrawerContent";
import AccountSettings from "../../screen/teacher/account/AccountSettings";
import {
  useNavigation,
  useNavigationState,
  useRoute,
} from "@react-navigation/native";
import VerifyAccount from "../../screen/teacher/account/VerifyAccount";
import Lesson from "../../screen/dashboard/Lesson";
import Ionicons from "@expo/vector-icons/Ionicons";
import { setContent, setLesson, setModule } from "../redux/slice/dataSlice";
import DashboardTeacher from "../../screen/dashboard/DashboardTeacher";
import Content from "../../screen/dashboard/Content";
import { setCurrentRoute } from "../redux/slice/setupSlice";

const DrawerRoutes = () => {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.auth.userData);

  const navigation = useNavigation();
  const Drawer = createDrawerNavigator();
  const module = useSelector((state) => state.data.module);
  const lessonData = useSelector((state) => state.data.lessonData);
  const contentData = useSelector((state) => state.data.contentData);

  const routeTo = () => {
    if (contentData !== null) {
      dispatch(setContent(null));
      dispatch(setCurrentRoute("Lesson"));
      navigation.navigate("Lesson");
    } else {
      dispatch(setLesson(null));
      dispatch(setCurrentRoute("Module"));
      navigation.navigate("Dashboard");
    }
  };

  return (
    <Drawer.Navigator
      initialRouteName={"DashTeacher"}
      screenOptions={{
        headerLeft: () => null,
        headerTitle: () =>
          lessonData !== null ? (
            <TouchableWithoutFeedback
              onPress={() => {
                routeTo();
              }}
            >
              <View style={styles.headers}>
                <Ionicons name="arrow-back" size={24} color="black" />
              </View>
            </TouchableWithoutFeedback>
          ) : (
            <TouchableWithoutFeedback
              onPress={() => {
                dispatch(setModule([]));
                navigation.navigate("DashTeacher");
              }}
            >
              {module?.length === 0 ? (
                <View style={styles.mtf}>
                  <Text style={styles.move}>Move</Text>
                  <Text style={styles.to}>To</Text>
                  <Text style={styles.fit}>Fit</Text>
                </View>
              ) : (
                <Ionicons name="arrow-back" size={24} color="black" />
              )}
            </TouchableWithoutFeedback>
          ),
        headerRight: () => !userData?.account && <CustomDrawerButton />,
      }}
      drawerContent={(props) => {
        return <CustomDrawerContent {...props} />;
      }}
    >
      <Drawer.Screen name="Dashboard" component={Dashboard} />
      <Drawer.Screen name="DashTeacher" component={DashboardTeacher} />
      <Drawer.Screen name="Lesson" component={Lesson} />
      <Drawer.Screen name="Content" component={Content} />
      <Drawer.Screen name="AccountSettings" component={AccountSettings} />
      <Drawer.Screen name="VerifyAccount" component={VerifyAccount} />
    </Drawer.Navigator>
  );
};

export default DrawerRoutes;

const styles = StyleSheet.create({
  move: { fontSize: 25, fontFamily: "Roboto-Black", color: "#B6622d" },
  to: { fontSize: 25, fontFamily: "Roboto-Medium", color: "#573111" },
  fit: { fontSize: 25, fontFamily: "Roboto-Light", color: "#1a1d24" },

  mtf: {
    flexDirection: "row",
  },
  title: {
    marginLeft: 10,
    fontSize: 20,
    fontFamily: "Roboto-Black",
    color: "#B6622d",
  },
  headers: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
});
