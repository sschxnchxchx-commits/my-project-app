import React from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';

// --- ข้อมูลสิ่งที่ชอบ ---
const LIKES_DATA = [
  { id: '1', title: 'พัฒนาแอปด้วย React Native' },
  { id: '2', title: 'เรียนรู้เทคโนโลยีใหม่ๆ' },
  { id: '3', title: 'เล่นเกม' },
  { id: '4', title: 'อ่านหนังสือ' },
  { id: '5', title: 'ฟังเพลง' },
  { id: '6', title: 'นั่งนับเงิน' },
  { id: '7', title: 'เล่นกับแมว' },
  { id: '8', title: 'อ่านฟิคนิยายเข้าวงการครั้งแรกตอนปี 1' },
];

// --- ข้อมูลสิ่งที่ไม่ชอบ ---
const DISLIKES_DATA = [
  { id: '1', title: 'เจอคนใจร้าย' },
  { id: '2', title: 'ระบบช้าและค้างมาก' },
];

const renderItem = ({ item, dotColor }: { item: { id: string; title: string }, dotColor: string }) => ( 
  <View style={styles.itemContainer}>
    <View style={[styles.dot, { backgroundColor: dotColor }]} />
    <Text style={styles.itemText}>{item.title}</Text> 
  </View>
);
const App = () => {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>

      {/* 1. ส่วนหัว (My Profile) */}
      <View style={styles.header}>
        <Text style={styles.headerText}>My Profile</Text>
      </View>

      {/* 2. บล็อก 3 สี (ID / Faculty / Major) */} 
      <View style={styles.row}>
        <View style={[styles.box, { backgroundColor: '#089108' }]}>
          <Text style={styles.boxText}>ID</Text>
          <Text style={styles.boxText}>66112248</Text>
        </View>
        <View style={[styles.box, { backgroundColor: '#141ac1' }]}>
          <Text style={styles.boxText}>Faculty</Text>
          <Text style={styles.boxText}>CE</Text>
        </View>
        <View style={[styles.box, { backgroundColor: '#0a7ba8' }]}>
          <Text style={styles.boxText}>Major</Text>
          <Text style={styles.boxText}>Computer Engineering</Text>
        </View>
      </View>

      {/* ส่วนข้อมูลส่วนตัว */}
      <View style={styles.contentSection}>
        <Text style={styles.title}>ข้อมูลส่วนตัว:</Text>
        <View style={styles.listItem}>
          <Text style={styles.itemText}>ชื่อ: ชลธิชา จิตนอก</Text>
        </View>
        <View style={styles.listItem}>
          <Text style={styles.itemText}>ชื่อเล่น: ICEAUM</Text>
        </View>
        <View style={styles.listItem}>
          <Text style={styles.itemText}>เมล: sschxnchxchx@gmail.com</Text>
        </View>
      </View>


      {/* 4. ส่วนการศึกษา */}
      <View style={styles.contentSection}>
        <Text style={styles.title}>การศึกษา:</Text>
        <View style={[styles.listItem, { borderLeftColor: '#74cf76' }]}>
          <Text style={styles.itemText}>มหาวิทยาลัย: ธุรกิจบัณฑิตย์</Text>
          <Text style={styles.itemText}>สาขา: วิศวกรรมคอมพิวเตอร์ ชั้นปี 3</Text>
        </View>
      </View>

      {/* 5. ที่อยู่ */}
      <View style={styles.contentSection}>
        <Text style={styles.title}>ที่อยู่:</Text>
        <View style={[styles.listItem, { borderLeftColor: '#5dcb69' }]}>
          <Text style={styles.itemText}>ท่าทราย หลักสี่ กรุงเทพมหานคร #หลังมอ</Text>
        </View>
      </View>

      {/* 6. สิ่งที่ชอบ (LIKES_DATA) */}
      <View style={styles.contentSection}>
        <FlatList
          data={LIKES_DATA} 
          renderItem={({ item }) => renderItem({ item, dotColor: '#caeb6e' })}
          keyExtractor={item => item.id}
          ListHeaderComponent={<Text style={styles.title}>สิ่งที่ชอบ</Text>}
          scrollEnabled={false} 
        />
      </View>

      {/* 7. สิ่งที่ไม่ชอบ (DISLIKES_DATA) */}
      <View style={styles.contentSection}>
        <FlatList
          data={DISLIKES_DATA} 
          renderItem={({ item }) => renderItem({ item, dotColor: '#bc44a4' })}
          keyExtractor={item => item.id}
          ListHeaderComponent={<Text style={styles.title}>สิ่งที่ไม่ชอบ</Text>}
          scrollEnabled={false} 
        />
      </View>

    </ScrollView>
  );
};
const styles = StyleSheet.create({
  scrollContent: {
    padding: 20,
    backgroundColor: '#f5f5f5', // เพิ่มสีพื้นหลังนิดนึงเพื่อให้เห็น //
  },
  header: {
    height: 100,           // ความสูง 100 
    backgroundColor: '#b01010a8',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginBottom: 20,
  },
  headerText: {
    color: 'white',
    fontSize: 27,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',  // จัดให้ Box เรียงแนวนอน
    justifyContent: 'space-between',
  },
  box: {
    flex: 1,               // ให้ทั้ง 3 กล่องขยายเท่าๆ กัน
    height: 100,
    marginHorizontal: 5,   // เว้นระยะห่างระหว่างกล่อง
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  boxText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  contentSection: {
    marginTop: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    padding: 15,
    backgroundColor: '#e987eb'
  },
  listItem: {
    backgroundColor: 'white',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    borderLeftWidth: 5,
    borderLeftColor: 'rgba(4, 136, 156, 0.78)'
  },
  itemText: {
    fontSize: 16,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  }
});

export default App;
