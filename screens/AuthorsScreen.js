import React from 'react';
import { ScrollView, View } from 'react-native';
import { Avatar, Text } from 'react-native-paper';
import styles from '../styles/AppStyle';

export default function AuthorsScreen() {
  const authors = [
    {
      name: 'รมิดา',
      email: 'ramida@email.com',
      avatar: 'https://cdn.jsdelivr.net/gh/368345221034-st-star/wsd/d2.jpg',
      info: [
        'รหัสนักศึกษา : 368345221032',
        'สาขา : เทคโนโลยีธุรกิจดิจิทัล',
        'เบอร์โทรศัพท์ : 0988804975',
      ],
    },
    {
      name: 'รัตนาภรณ์',
      email: 'rattanaporn@email.com',
      avatar: 'https://cdn.jsdelivr.net/gh/368345221034-st-star/wsd/d1.jpg',
      info: [
        'รหัสนักศึกษา : 368345221034',
        'สาขา : เทคโนโลยีธุรกิจดิจิทัล',
        'เบอร์โทรศัพท์ : 0802472183',
      ],
    },
    {
      name: 'วรรณวิสา',
      email: 'anan@email.com',
      avatar: 'https://cdn.jsdelivr.net/gh/368345221034-st-star/wsd/d3.jpg',
      info: [
        'รหัสนักศึกษา : 368345221036',
        'สาขา : เทคโนโลยีธุรกิจดิจิทัล',
        'เบอร์โทรศัพท์ : 0930185131',
      ],
    },
  ];

  return (
    <ScrollView
      style={styles.pad}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <View style={{ marginBottom: 20 }}>
        <Text
          style={{
            fontSize: 24,
            fontWeight: '900',
            color: '#0F172A',
            textAlign: 'center',
          }}
        >
          👨‍💻 ทีมผู้จัดทำ
        </Text>

        <Text
          style={{
            textAlign: 'center',
            color: '#64748B',
            marginTop: 6,
            fontSize: 14,
          }}
        >
          Fuel Trip Calculator Project
        </Text>
      </View>

      {/* CARDS */}
      {authors.map((author, index) => (
        <View
          key={index}
          style={{
            backgroundColor: '#fff',
            borderRadius: 24,
            padding: 18,
            marginBottom: 20,
            shadowColor: '#000',
            shadowOpacity: 0.06,
            shadowRadius: 12,
            elevation: 4,
          }}
        >
          {/* Avatar + Name */}
          <View
            style={{
              alignItems: 'center',
              marginTop: 10,
            }}
          >
            <Avatar.Image
              size={90}
              source={{ uri: author.avatar }}
              style={{
                backgroundColor: '#fff',
                marginBottom: 10,
              }}
            />

            <Text
              style={{
                fontSize: 18,
                fontWeight: '900',
                color: '#0F172A',
              }}
            >
              {author.name}
            </Text>

            <Text
              style={{
                fontSize: 13,
                color: '#64748B',
                marginTop: 2,
              }}
            >
              {author.email}
            </Text>
          </View>

          {/* Info Box */}
          <View
            style={{
              marginTop: 14,
              backgroundColor: '#F8FAFC',
              borderRadius: 16,
              padding: 14,
            }}
          >
            {author.info.map((line, i) => (
              <Text
                key={i}
                style={{
                  fontSize: 13,
                  color: '#334155',
                  marginBottom: 6,
                  fontWeight: '500',
                }}
              >
                • {line}
              </Text>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}