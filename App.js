import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* ===== ส่วนหัวร้าน (ขั้นที่ 2) ===== */}
      <View style={styles.header}>
        <Image source={require('./assets/icon.png')} style={styles.logo} />
        <View>
          <Text style={styles.shopName}>NC Coffee</Text>
          <Text style={styles.slogan}>กาแฟสดหน้าวิทยาลัย</Text>
        </View>
      </View>

      {/* ===== รายการเมนู (ขั้นที่ 3–4) ===== */}
      <ScrollView contentContainerStyle={styles.list}>
        <View style={styles.card}>
          <Text style={styles.emoji}>☕</Text>
          <View style={styles.info}>
            <Text style={styles.name}>อเมริกาโน่</Text>
            <Text style={styles.detail}>กาแฟดำ เข้มข้น หอมกรุ่น</Text>
          </View>
          <Text style={styles.price}>45 ฿</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.emoji}>🥛</Text>
          <View style={styles.info}>
            <Text style={styles.name}>ลาเต้</Text>
            <Text style={styles.detail}>กาแฟผสมนมสด นุ่มละมุน</Text>
          </View>
          <Text style={styles.price}>50 ฿</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.emoji}>🍵</Text>
          <View style={styles.info}>
            <Text style={styles.name}>ชาเขียวนม</Text>
            <Text style={styles.detail}>มัทฉะแท้ หวานน้อยได้</Text>
          </View>
          <Text style={styles.price}>45 ฿</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.emoji}>🍫</Text>
          <View style={styles.info}>
            <Text style={styles.name}>โกโก้เย็น</Text>
            <Text style={styles.detail}>โกโก้เข้ม ๆ ชื่นใจ</Text>
          </View>
          <Text style={styles.price}>40 ฿</Text>
        </View>

        {/* --- เมนูที่เพิ่มใหม่ 3 รายการ --- */}
        <View style={styles.card}>
          <Text style={styles.emoji}>🧋</Text>
          <View style={styles.info}>
            <Text style={styles.name}>ชาไทยเย็น</Text>
            <Text style={styles.detail}>ชาใต้แท้ หอมมัน หวานกำลังดี</Text>
          </View>
          <Text style={styles.price}>45 ฿</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.emoji}>☕</Text>
          <View style={styles.info}>
            <Text style={styles.name}>คาปูชิโน่</Text>
            <Text style={styles.detail}>เอสเพรสโซ่ท็อปฟองนมนุ่มฟู</Text>
          </View>
          <Text style={styles.price}>50 ฿</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.emoji}>🥐</Text>
          <View style={styles.info}>
            <Text style={styles.name}>ครัวซองต์เนยสด</Text>
            <Text style={styles.detail}>อบใหม่ทุกเช้า กรอบนอกนุ่มใน</Text>
          </View>
          <Text style={styles.price}>55 ฿</Text>
        </View>
      </ScrollView>

      {/* ===== ส่วนท้าย (ขั้นที่ 5) ===== */}
      <Text style={styles.footer}>เปิดทุกวัน 07:00 – 16:00 น.</Text>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#6F4E37',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  shopName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  slogan: {
    fontSize: 14,
    color: '#F3E5D8',
  },
  list: {
    padding: 16,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
  },
  emoji: {
    fontSize: 36,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  detail: {
    fontSize: 14,
    color: '#8D6E63',
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6F4E37',
  },
  footer: {
    textAlign: 'center',
    padding: 16,
    color: '#8D6E63',
  },
});