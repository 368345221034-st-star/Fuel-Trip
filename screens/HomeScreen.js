import React from 'react';
import { ScrollView, View } from 'react-native';
import { Card, Avatar, Text } from 'react-native-paper';
import styles from '../styles/AppStyle';

export default function HomeScreen({ setIndex }) {
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>🚗 คำนวณทริปน้ำมัน</Text> 
          <Text style={styles.subtitle}>
            คำนวณค่าเดินทางแบบง่าย ๆ และแม่นยำ
          </Text>
        </View>

        {/* SECTION TITLE */}
        <Text style={styles.sectionTitle}>เมนูหลัก</Text>

        {/* GRID MENU */}
        <View style={styles.grid}>

          {/* เมนูคำนวณทริป */}
          <Card style={styles.card} onPress={() => setIndex(1)}>
            <Card.Content style={styles.cardContent}>
              <Avatar.Icon size={58} icon="map-marker-path" style={styles.iconBlue} />
              <Text style={styles.text}>คำนวณทริป</Text>
            </Card.Content>
          </Card>

        <Card style={styles.card} onPress={() => setIndex(3)}>
          <Card.Content style={styles.cardContent}>
            <Avatar.Icon size={58} icon="gas-station" style={styles.iconOrange} />
            <Text style={styles.text}>ค่าน้ำมันวันนี้</Text>
          </Card.Content>
        </Card>

          {/* เมนูต่อคน */}
          <Card style={styles.card} onPress={() => setIndex(2)}>
            <Card.Content style={styles.cardContent}>
              <Avatar.Icon size={58} icon="account-group" style={styles.iconGreen} />
              <Text style={styles.text}>ต่อคน</Text>
            </Card.Content>
          </Card>

          

        </View>
      </ScrollView>
    </View>
  );
}
