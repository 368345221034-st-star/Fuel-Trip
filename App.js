import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native';
import {
  Provider as PaperProvider,
  Appbar,
  BottomNavigation,
} from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import HomeScreen from './screens/HomeScreen';
import FuelCalcScreen from './screens/FuelCalcScreen';
import SummaryScreen from './screens/SummaryScreen';
import OilPriceScreen from './screens/OilPriceScreen';
import ProfileScreen from './screens/ProfileScreen';
import AuthorsScreen from './screens/AuthorsScreen';

const Drawer = createDrawerNavigator();

function MainApp() {
  const [index, setIndex] = useState(0);

  // Shared State
  const [distance, setDistance] = useState('400');
  const [efficiency, setEfficiency] = useState('15');
  const [oilPrice, setOilPrice] = useState('0');
  const [passengers, setPassengers] = useState('1');

  const [totalCost, setTotalCost] = useState(0);
  const [costPerPerson, setCostPerPerson] = useState(0);

  useEffect(() => {
    const d = parseFloat(distance) || 0;
    const e = parseFloat(efficiency) || 1;
    const p = parseFloat(oilPrice) || 0;
    const n = parseInt(passengers) || 1;

    const total = (d / e) * p;

    setTotalCost(total);
    setCostPerPerson(total / n);
  }, [distance, efficiency, oilPrice, passengers]);

  const routes = [
    {
      key: 'home',
      title: 'หน้าแรก',
      icon: 'home',
    },
    {
      key: 'calculator',
      title: 'คำนวณ',
      icon: 'calculator',
    },
    {
      key: 'summary',
      title: 'สรุป',
      icon: 'file-document',
    },
    {
      key: 'oil',
      title: 'น้ำมัน',
      icon: 'gas-station',
    },
  ];

  const renderScene = ({ route }) => {
    switch (route.key) {
      case 'home':
        return (
          <HomeScreen
            setIndex={setIndex}
          />
        );

      case 'calculator':
        return (
          <FuelCalcScreen
            setIndex={setIndex}
            distance={distance}
            setDistance={setDistance}
            efficiency={efficiency}
            setEfficiency={setEfficiency}
            oilPrice={oilPrice}
            setOilPrice={setOilPrice}
            peopleCount={passengers}
            setPeopleCount={setPassengers}
          />
        );

      case 'summary':
        return (
          <SummaryScreen
            setIndex={setIndex}
            distance={distance}
            efficiency={efficiency}
            fuelPrice={oilPrice}
            totalCost={totalCost}
            peopleCount={passengers}
            costPerPerson={costPerPerson}
          />
        );

      case 'oil':
        return (
          <OilPriceScreen />
        );

      default:
        return null;
    }
  };

  const getTitle = () => {
    switch (index) {
      case 0:
        return 'Fuel Trip Calculator';

      case 1:
        return 'คำนวณค่าน้ำมัน';

      case 2:
        return 'สรุปค่าใช้จ่าย';

      case 3:
        return 'ราคาน้ำมันวันนี้';

      default:
        return 'Fuel Trip Calculator';
    }
  };

  return (
    <PaperProvider>
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: '#F8FAFC',
        }}
      >
        <Appbar.Header
          style={{
            backgroundColor: '#2563EB',
          }}
        >
          <Appbar.Content
            title={getTitle()}
            titleStyle={{
              color: '#FFFFFF',
              fontWeight: 'bold',
            }}
          />
        </Appbar.Header>

        <BottomNavigation
          navigationState={{
            index,
            routes,
          }}
          onIndexChange={setIndex}
          renderScene={renderScene}
          activeColor="#2563EB"
          inactiveColor="#64748B"
          barStyle={{
            backgroundColor: '#FFFFFF',
          }}
        />
      </SafeAreaView>
    </PaperProvider>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="เมนูหลัก"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2563EB',
          },
          headerTintColor: '#FFFFFF',
          drawerActiveTintColor: '#2563EB',
          drawerInactiveTintColor: '#334155',
        }}
      >
        <Drawer.Screen
          name="เมนูหลัก"
          component={MainApp}
        />

        <Drawer.Screen
          name="โปรไฟล์ผู้ใช้"
          component={ProfileScreen}
        />

        <Drawer.Screen
          name="ผู้จัดทำ"
          component={AuthorsScreen}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}