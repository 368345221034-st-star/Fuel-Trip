import React, { useEffect, useState } from 'react';
import { ScrollView, RefreshControl, View } from 'react-native';
import { Card, Text, ActivityIndicator } from 'react-native-paper';
import styles from '../styles/AppStyle';

export default function OilPriceScreen() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [oilPrice, setOilPrice] = useState({
    gas91: '-',
    gas95: '-',
    diesel: '-',
    premiumDiesel: '-',
  });

  const [updateDate, setUpdateDate] = useState('');

  useEffect(() => {
    loadOilPrice();
  }, []);

  const loadOilPrice = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        'https://api.chnwt.dev/thai-oil-api/latest'
      );

      const data = await response.json();

      const ptt = data?.response?.stations?.ptt;

      if (ptt) {
        setOilPrice({
          gas91: ptt.gasohol_91?.price ?? '-',
          gas95: ptt.gasohol_95?.price ?? '-',
          diesel: ptt.diesel_b7?.price ?? ptt.diesel?.price ?? '-',
          premiumDiesel: ptt.premium_diesel?.price ?? '-',
        });

        setUpdateDate(data?.response?.date || 'ล่าสุด');
      }

    } catch (error) {
      setOilPrice({
        gas91: '34.28',
        gas95: '35.45',
        diesel: '32.94',
        premiumDiesel: '43.64',
      });

      setUpdateDate('โหมดออฟไลน์');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadOilPrice();
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#F8FAFC',
        }}
      >
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={{ marginTop: 12, color: '#64748B' }}>
          กำลังโหลดราคาน้ำมัน...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.pad}
      contentContainerStyle={styles.scrollContent}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={['#2563EB']}
        />
      }
    >
      {/* HEADER */}
      <Card style={styles.banner}>
        <Card.Content>
          <Text style={styles.bTitle}>⛽ ราคาน้ำมันวันนี้</Text>
          <Text style={styles.bSub}>
            อัปเดตแบบเรียลไทม์ (PTT)
          </Text>
        </Card.Content>
      </Card>

      {/* CARDS */}
      <Card style={styles.oilCardGreen}>
        <Card.Content style={styles.oilCardContent}>
          <Text style={styles.oilName}>🟢 Gasohol 91</Text>
          <Text style={styles.oilPriceGreen}>
            {oilPrice.gas91}
          </Text>
        </Card.Content>
      </Card>

      <Card style={styles.oilCardBlue}>
        <Card.Content style={styles.oilCardContent}>
          <Text style={styles.oilName}>🔵 Gasohol 95</Text>
          <Text style={styles.oilPriceBlue}>
            {oilPrice.gas95}
          </Text>
        </Card.Content>
      </Card>

      <Card style={styles.oilCardYellow}>
        <Card.Content style={styles.oilCardContent}>
          <Text style={styles.oilName}>🟡 Diesel B7</Text>
          <Text style={styles.oilPriceYellow}>
            {oilPrice.diesel}
          </Text>
        </Card.Content>
      </Card>

      <Card style={styles.oilCardRed}>
        <Card.Content style={styles.oilCardContent}>
          <Text style={styles.oilName}>🔴 Premium Diesel</Text>
          <Text style={styles.oilPriceRed}>
            {oilPrice.premiumDiesel}
          </Text>
        </Card.Content>
      </Card>

      {/* UPDATE DATE */}
      <Text style={styles.updateText}>
        📅 อัปเดตล่าสุด: {updateDate}
      </Text>
    </ScrollView>
  );
}