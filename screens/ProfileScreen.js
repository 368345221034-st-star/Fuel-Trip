import React from 'react';
import { View } from 'react-native';
import { Avatar, Text } from 'react-native-paper';
import styles from '../styles/AppStyle'; // ✅ ใช้สไตล์จาก AppStyle.js

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      {/* Avatar พร้อมรูปการ์ตูนน่ารัก */}
      <View style={styles.profileAvatarWrapper}>
        <Avatar.Image 
          size={120} 
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/4140/4140048.png' }} 
          style={styles.avatar}
        />
      </View>

      {/* ข้อมูลผู้ใช้ */}
      <Text style={styles.profileName}>สมชาย</Text>
      <Text style={styles.profileEmail}>example@email.com</Text>

      {/* Card ข้อมูลเพิ่มเติม */}
      <View style={styles.profileInfoCard}>
        <View style={styles.menuItem}>
          <Text style={styles.menuText}>รถที่ใช้งาน : Toyota Yaris</Text>
        </View>
        <View style={styles.menuItem}>
          <Text style={styles.menuText}>น้ำมันที่ใช้ : Gasohol 95</Text>
        </View>
        <View style={styles.menuItem}>
          <Text style={styles.menuText}>จังหวัด : สุพรรณบุรี</Text>
        </View>
        <View style={styles.menuItem}>
          <Text style={styles.menuText}>โทร : 08X-XXX-XXXX</Text>
        </View>
      </View>

      {/* ปุ่มออกจากระบบ */}
      <View style={styles.logoutCard}>
        <Text style={styles.logoutText}>ออกจากระบบ</Text>
      </View>
    </View>
  );
}
