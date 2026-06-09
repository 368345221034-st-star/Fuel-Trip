import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Card, Text } from 'react-native-paper';
import styles from '../styles/AppStyle';

export default function FuelCalcScreen({
  setIndex,
  distance,
  setDistance,
  efficiency,
  setEfficiency,
  oilPrice,
  setOilPrice,
  peopleCount,
  setPeopleCount,
}) {

  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');

  const [oilPriceData, setOilPriceData] = useState({
    gas91: '-',
    gas95: '-',
    diesel: '-',
    premiumDiesel: '-',
  });

  const [selectedFuel, setSelectedFuel] = useState('gas91');

  // ===== โหลดราคาน้ำมัน =====
  useEffect(() => {
    const loadOilPrice = async () => {
      try {
        const res = await fetch('https://api.chnwt.dev/thai-oil-api/latest');
        const data = await res.json();

        const ptt = data?.response?.stations?.ptt;

        if (ptt) {
          setOilPriceData({
            gas91: ptt.gasohol_91?.price ?? '-',
            gas95: ptt.gasohol_95?.price ?? '-',
            diesel: ptt.diesel_b7?.price ?? ptt.diesel?.price ?? '-',
            premiumDiesel: ptt.premium_diesel?.price ?? '-',
          });
        }
      } catch (e) {
        console.log(e);
      }
    };

    loadOilPrice();
  }, []);

  // ===== sync ราคาน้ำมัน =====
  useEffect(() => {
    const price = oilPriceData[selectedFuel];
    if (price && price !== '-') {
      setOilPrice(String(price));
    }
  }, [selectedFuel, oilPriceData]);

  // ===== “คำนวณระยะทางแบบไม่ใช้ API” =====
  // 👉 จำลอง: ใส่เลขระยะทางเองจากต้นทาง-ปลายทาง (หรือผู้ใช้กรอกเอง)
  const calculateDistance = () => {
    if (!origin || !destination) {
      Alert.alert('กรุณากรอกต้นทางและปลายทาง');
      return;
    }

    // 🎯 โหมดง่าย: ให้ user ใส่ระยะเอง (หรือระบบคาดการณ์แบบ mock)
    const mockDistance = Math.floor(Math.random() * 200) + 50;

    setDistance(String(mockDistance));

    Alert.alert(
      'คำนวณระยะทางแล้ว',
      `${origin} → ${destination}\nประมาณ ${mockDistance} กม.`
    );
  };

  // ===== คำนวณ =====
  const selectedPrice = parseFloat(oilPriceData[selectedFuel]) || 0;

  const totalCost =
    ((parseFloat(distance) || 0) /
      (parseFloat(efficiency) || 1)) *
    selectedPrice;

  const people = parseInt(peopleCount) || 1;
  const costPerPerson = totalCost / people;

  const fuelTypes = [
    { id: 'gas91', label: 'Gasohol 91', color: '#10B981', dotColor: '🟢' },
    { id: 'gas95', label: 'Gasohol 95', color: '#3B82F6', dotColor: '🔵' },
    { id: 'diesel', label: 'Diesel B7', color: '#F59E0B', dotColor: '🟡' },
    { id: 'premiumDiesel', label: 'Premium Diesel', color: '#EF4444', dotColor: '🔴' },
  ];

  return (
    <ScrollView style={styles.pad} contentContainerStyle={styles.scrollContent}>

      {/* ===== ต้นทาง ===== */}
      <View style={styles.space}>
        <Text style={styles.label}>📍 ต้นทาง</Text>
        <TextInput style={styles.input} value={origin} onChangeText={setOrigin} />
      </View>

      {/* ===== ปลายทาง ===== */}
      <View style={styles.space}>
        <Text style={styles.label}>🏁 ปลายทาง</Text>
        <TextInput style={styles.input} value={destination} onChangeText={setDestination} />
      </View>

      {/* ===== ปุ่มคำนวณ ===== */}
      <TouchableOpacity style={styles.calcActionBtn} onPress={calculateDistance}>
        <Text style={styles.calcActionBtnText}>🗺️ คำนวณระยะทาง</Text>
      </TouchableOpacity>

      {/* ===== ระยะทาง ===== */}
      <View style={styles.space}>
        <Text style={styles.label}>🚗 ระยะทาง (กม.)</Text>
        <TextInput
          style={styles.input}
          value={distance}
          onChangeText={(t) => setDistance(t.replace(/[^0-9.]/g, ''))}
          placeholder="เช่น 120"
        />
      </View>

      {/* ===== อัตราสิ้นเปลือง ===== */}
      <View style={styles.space}>
        <Text style={styles.label}>📊 กม./ลิตร</Text>
        <TextInput
          style={styles.input}
          value={efficiency}
          onChangeText={(t) => setEfficiency(t.replace(/[^0-9.]/g, ''))}
        />
      </View>

      {/* ===== คน ===== */}
      <View style={styles.space}>
        <Text style={styles.label}>👥 คน</Text>
        <TextInput
          style={styles.input}
          value={peopleCount}
          onChangeText={(t) => setPeopleCount(t.replace(/[^0-9]/g, ''))}
        />
      </View>

      {/* ===== น้ำมัน ===== */}
      <View style={styles.space}>
        <Text style={styles.label}>⛽ เลือกน้ำมัน</Text>

        <View style={styles.fuelGridContainer}>
          {fuelTypes.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => setSelectedFuel(item.id)}
              style={[
                styles.fuelChipCard,
                selectedFuel === item.id && {
                  borderColor: item.color,
                  backgroundColor: item.color + '10',
                },
              ]}
            >
              <Text>{item.dotColor}</Text>
              <Text>{item.label}</Text>
              <Text>{oilPriceData[item.id]} บ./ลิตร</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* ===== ผลลัพธ์ ===== */}
      <Card style={styles.resultCard}>
        <Card.Content style={{ alignItems: 'center' }}>
          <Text style={styles.resultTitle}>ค่าน้ำมันรวม</Text>

          <Text style={styles.resultValue}>
            {totalCost.toFixed(2)} บาท
          </Text>

          <Text>
            คนละ {costPerPerson.toFixed(2)} บาท
          </Text>

          {/* ไปหน้าสรุป */}
          <TouchableOpacity
            style={styles.calcActionBtn}
            onPress={() => setIndex(2)}
          >
            <Text style={styles.calcActionBtnText}>
              ดูสรุป 🚀
            </Text>
          </TouchableOpacity>

        </Card.Content>
      </Card>

    </ScrollView>
  );
}