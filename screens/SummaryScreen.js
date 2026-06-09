import React from 'react';
import {
  ScrollView,
  View,
  TouchableOpacity,
} from 'react-native';
import { Text } from 'react-native-paper';
import styles from '../styles/AppStyle';

export default function SummaryScreen({
  setIndex,
  distance = '0',
  efficiency = '1',
  fuelPrice = '0',
  totalCost = 0,
  peopleCount = '1',
  costPerPerson = 0,
}) {
  const fuelUsed =
    (parseFloat(distance) || 0) /
    (parseFloat(efficiency) || 1);

  // 🌱 คำนวณผลกระทบสิ่งแวดล้อม
  const co2Emission = fuelUsed * 2.31;
  const crudeOilUsed = fuelUsed * 0.85;
  const energyProduced = fuelUsed * 34.2;

  return (
    <ScrollView
      style={styles.pad}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* การ์ดสรุปยอดรวม */}
      <View style={styles.summaryMainCard}>
        <View style={styles.summaryHeader}>
          <Text style={styles.summaryTitle}>
            🚗 สรุปค่าใช้จ่ายทริปนี้
          </Text>

          <Text style={styles.summaryBigPrice}>
            {Number(totalCost).toFixed(2)}
          </Text>

          <Text style={styles.summaryUnitText}>
            บาท
          </Text>
        </View>

        {/* ระยะทาง */}
        <View style={styles.summaryDetailRow}>
          <View style={styles.summaryLeftMeta}>
            <Text style={styles.summaryIconText}>
              📍
            </Text>

            <Text style={styles.summaryLabelText}>
              ระยะทางรวม
            </Text>
          </View>

          <Text style={styles.summaryValueText}>
            {distance} กม.
          </Text>
        </View>

        {/* อัตราสิ้นเปลือง */}
        <View style={styles.summaryDetailRow}>
          <View style={styles.summaryLeftMeta}>
            <Text style={styles.summaryIconText}>
              📉
            </Text>

            <Text style={styles.summaryLabelText}>
              อัตราสิ้นเปลือง
            </Text>
          </View>

          <Text style={styles.summaryValueText}>
            {efficiency} กม./ลิตร
          </Text>
        </View>

        {/* ราคาน้ำมัน */}
        <View style={styles.summaryDetailRow}>
          <View style={styles.summaryLeftMeta}>
            <Text style={styles.summaryIconText}>
              ⛽
            </Text>

            <Text style={styles.summaryLabelText}>
              ราคาน้ำมัน
            </Text>
          </View>

          <Text style={styles.summaryValueText}>
            {Number(fuelPrice).toFixed(2)}
            {' '}บาท/ลิตร
          </Text>
        </View>

        {/* ปริมาณน้ำมันที่ใช้ */}
        <View style={styles.summaryDetailRow}>
          <View style={styles.summaryLeftMeta}>
            <Text style={styles.summaryIconText}>
              🛢️
            </Text>

            <Text style={styles.summaryLabelText}>
              น้ำมันที่ใช้
            </Text>
          </View>

          <Text style={styles.summaryValueText}>
            {fuelUsed.toFixed(2)} ลิตร
          </Text>
        </View>
      </View>

      {/* การ์ดหารต่อคน */}
      <View style={styles.splitSectionCard}>
        <View style={styles.splitHeader}>
          <Text style={styles.splitTitle}>
            👥 ยอดหารต่อคน
          </Text>

          <View style={styles.splitCountBadge}>
            <Text style={styles.splitCountText}>
              {peopleCount} คน
            </Text>
          </View>
        </View>

        <View style={styles.splitPriceBlock}>
          <Text style={styles.splitPriceValue}>
            {Number(costPerPerson).toFixed(2)}
          </Text>

          <Text style={styles.splitUnitText}>
            บาท / คน
          </Text>
        </View>
      </View>

      {/* 🌱 ผลกระทบต่อสิ่งแวดล้อม */}
      <View style={styles.splitSectionCard}>
        <View style={styles.splitHeader}>
          <Text style={styles.splitTitle}>
            🌱 ผลกระทบต่อสิ่งแวดล้อม
          </Text>
        </View>

        <View style={styles.summaryDetailRow}>
          <View style={styles.summaryLeftMeta}>
            <Text style={styles.summaryIconText}>
              🌍
            </Text>

            <Text style={styles.summaryLabelText}>
              CO₂ ที่ปล่อย
            </Text>
          </View>

          <Text style={styles.summaryValueText}>
            {co2Emission.toFixed(2)} กก.
          </Text>
        </View>

        <View style={styles.summaryDetailRow}>
          <View style={styles.summaryLeftMeta}>
            <Text style={styles.summaryIconText}>
              🛢️
            </Text>

            <Text style={styles.summaryLabelText}>
              น้ำมันดิบที่ใช้
            </Text>
          </View>

          <Text style={styles.summaryValueText}>
            {crudeOilUsed.toFixed(2)} ลิตร
          </Text>
        </View>

        <View style={styles.summaryDetailRow}>
          <View style={styles.summaryLeftMeta}>
            <Text style={styles.summaryIconText}>
              ⚡
            </Text>

            <Text style={styles.summaryLabelText}>
              พลังงานที่ใช้
            </Text>
          </View>

          <Text style={styles.summaryValueText}>
            {energyProduced.toFixed(0)} MJ
          </Text>
        </View>
      </View>

      {/* ปุ่มกลับ */}
      <TouchableOpacity
        style={styles.calcActionBtn}
        activeOpacity={0.8}
        onPress={() => setIndex(1)}
      >
        <Text style={styles.calcActionBtnText}>
          🔙 กลับไปคำนวณใหม่
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}