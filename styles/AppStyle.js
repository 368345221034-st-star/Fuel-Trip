import { StyleSheet } from 'react-native';

const COLORS = {
  primary: '#4F46E5',      // Indigo ไฮไลท์หลักสไตล์แอปชั้นนำ
  background: '#F8FAFC',   // Slate 50 ขาวนวล สบายตา ไม่สว่างจ้าเกินไป
  white: '#FFFFFF',
  textDark: '#0F172A',     // Slate 900 สีตัวอักษรเข้มแบบโมเดิร์น
  textGray: '#475569',     // Slate 600 สีตัวอักษรรอง อ่านง่าย
  subtitle: '#E2E8F0',

  blue: '#3B82F6',
  orange: '#F59E0B',
  green: '#10B981',        // Emerald Green ดูพรีเมียมและเฮลตี้ขึ้น
  purple: '#8B5CF6',
};

const styles = StyleSheet.create({
  /* =========================
   * LAYOUT
   * ========================= */
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20, // เพิ่มพื้นที่ด้านข้างให้ดูไม่ อึดอัด
  },

  scrollContent: {
    paddingBottom: 40,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 24,
  },

  /* =========================
   * HEADER
   * ========================= */
  header: {
    backgroundColor: COLORS.primary,
    paddingVertical: 36,   // เพิ่มความลึกให้แบนเนอร์หัวเรื่อง
    paddingHorizontal: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    shadowColor: COLORS.primary, // ใช้เงาสีเดียวกับแบรนด์เพื่อความพรีเมียม
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: 0.5,
  },

  subtitle: {
    fontSize: 14,
    color: COLORS.subtitle,
    marginTop: 10,
    lineHeight: 20,
  },

  /* =========================
   * SECTION
   * ========================= */
  sectionTitle: {
    marginTop: 28,
    marginLeft: 4,
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textDark,
    letterSpacing: 0.3,
  },

  /* =========================
   * CARD
   * ========================= */
  card: {
    width: '48%', // จัดสัดส่วนให้พอดีหน้าจอมากขึ้น
    marginBottom: 16,
    borderRadius: 24, // เพิ่มความโค้งมนสไตล์ iOS
    backgroundColor: COLORS.white,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05, // เงานุ่มๆ ไม่ดำทึบ
    shadowRadius: 12,
    elevation: 3,
  },

  cardContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24, // เพิ่มพื้นที่หายใจให้ไอคอนเมนู
  },

  /* =========================
   * TEXT
   * ========================= */
  text: {
    marginTop: 14,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textDark,
    letterSpacing: 0.3,
    textAlign: 'center',
  },

  /* =========================
   * ICON COLORS
   * ========================= */
  iconBlue: { backgroundColor: COLORS.blue },
  iconOrange: { backgroundColor: COLORS.orange },
  iconGreen: { backgroundColor: COLORS.green },

  /* =========================
   * PROFILE SCREEN
   * ========================= */
  profileHeader: { height: 0 },

  profileAvatarWrapper: {
    marginTop: 24,
    borderWidth: 6,
    borderColor: '#ffffff',
    borderRadius: 70,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 8,
    alignSelf: 'center',
  },

  avatar: { backgroundColor: '#fff' },

  profileName: {
    textAlign: 'center',
    marginTop: 16,
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.textDark,
  },

  profileEmail: {
    textAlign: 'center',
    fontSize: 14,
    color: '#64748B',
    marginTop: 6,
  },

  profileInfoCard: {
    backgroundColor: COLORS.white,
    marginTop: 28,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 4,
    alignSelf: 'center',
    width: '90%',
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },

  menuText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textDark,
  },

  logoutCard: {
    backgroundColor: '#fff',
    marginTop: 24,
    borderRadius: 24,
    shadowColor: '#EF4444', // เงาสีแดงเรื่อๆ เตือนว่าเป็นปุ่มออกจากระบบ
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
    alignSelf: 'center',
    width: '90%',
  },

  logoutText: {
    textAlign: 'center',
    paddingVertical: 18,
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '700',
  },

  /* =========================
   * NEW PREMIUM SUMMARY SCREEN
   * ========================= */
  summaryMainCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 22,
    marginBottom: 20,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  summaryHeader: {
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1.5,
    borderBottomColor: '#F1F5F9',
    borderStyle: 'dashed', // เส้นประเพิ่มลูกเล่นเหมือนใบเสร็จ
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#4F46E5',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  summaryBigPrice: {
    fontSize: 42,
    fontWeight: '950',
    color: '#0F172A',
    letterSpacing: -1,
  },
  summaryUnitText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#64748B',
    marginTop: 4,
  },
  summaryDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  summaryLeftMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryIconText: {
    fontSize: 18,
    marginRight: 10,
  },
  summaryLabelText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
  summaryValueText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },

  /* โซนการ์ดหารค่าน้ำมันแบบตัวแม่ */
  splitSectionCard: {
    backgroundColor: '#EEF2FF', // พื้นหลังสีครามสว่างใส
    borderRadius: 24,
    padding: 20,
    borderWidth: 1.5,
    borderColor: '#E0E7FF',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
    margin: 10,
  },
  splitHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  splitTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#4F46E5',
  },
  splitCountBadge: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  splitCountText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  splitPriceBlock: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    marginTop: 4,
  },
  splitPriceValue: {
    fontSize: 34,
    fontWeight: '900',
    color: '#4F46E5',
    letterSpacing: -0.5,
  },
  splitUnitText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#64748B',
    marginLeft: 6,
  },

  /* =========================
   * HISTORY SCREEN
   * ========================= */
  pad: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },

  banner: {
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    marginBottom: 24,
    paddingVertical: 22,
    paddingHorizontal: 22,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 6,
  },

  bTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: 0.5,
  },

  bSub: {
    fontSize: 14,
    color: COLORS.subtitle,
    marginTop: 8,
  },

  historyCard: {
    borderRadius: 20,
    backgroundColor: COLORS.white,
    marginBottom: 16,
    paddingVertical: 18,
    paddingHorizontal: 18,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4,
  },

  historyTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.textDark,
  },

  historyDate: {
    fontSize: 13,
    color: '#94A3B8', // เทาอ่อนลงเล็กน้อยเพื่อสร้าง Visual Hierarchy ให้ข้อมูลหลักเด่นขึ้น
    fontStyle: 'italic',
  },

  historyLabel: {
    fontSize: 15,
    color: COLORS.textGray,
  },

  historyValue: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.primary,
  },

  emptyText: {
    marginTop: 60,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textGray,
    opacity: 0.6,
  },

  /* =========================
   * FUEL CALC SCREEN & CARD UI
   * ========================= */
  space: { marginBottom: 24 },

  label: {
    fontSize: 15,
    fontWeight: '700', // ปรับตัวหนาขึ้นให้แยกพาร์ทชัดเจน
    color: COLORS.textDark,
    marginBottom: 10,
  },

  input: {
    borderWidth: 1.5, // เพิ่มความหนาของเส้นขอบเล็กน้อยให้ดูคมชัดขึ้น
    borderColor: '#E2E8F0', // ปรับสีเส้นขอบให้เนียนตาขึ้น (Slate 200)
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14, // เพิ่มความสูงให้กดง่าย (Tap Target) ตามมาตรฐาน UI
    fontSize: 15,
    backgroundColor: COLORS.white,
    color: COLORS.textDark,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },

  pickerWrapper: {
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    backgroundColor: COLORS.white,
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },

  /* แถบตารางชิปชนิดน้ำมันหนาแน่น */
  fuelGridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  fuelChipCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  fuelChipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  fuelChipDot: {
    fontSize: 16,
  },
  fuelActiveBadge: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'transparent',
  },
  fuelChipLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textGray,
    marginBottom: 4,
  },
  fuelChipPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textDark,
  },
  fuelChipUnit: {
    fontSize: 11,
    fontWeight: '500',
    color: '#94A3B8',
  },

  /* การ์ดและกล่องแสดงผลรวม */
  resultCard: {
    backgroundColor: '#EEF2FF',
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#E0E7FF',
    marginTop: 10,
    paddingVertical: 16,
  },
  resultTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4F46E5',
    letterSpacing: 0.5,
    marginBottom: 6,
    textAlign: 'center',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    marginTop: 2,
  },
  resultValue: {
    fontSize: 38,
    fontWeight: '900',
    color: '#0F172A',
  },
  currencyText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#475569',
    marginLeft: 8,
  },

  /* ปุ่มแอคชันกดคำนวณและย้ายไปหน้าถัดไป */
  calcActionBtn: {
    backgroundColor: '#4F46E5',
    width: '90%',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    alignSelf: 'center',
  },
  calcActionBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
    /* =========================
   * ENVIRONMENT CARD
   * ========================= */
  envCard: {
    backgroundColor: '#ECFDF5',
    borderRadius: 24,
    padding: 20,
    marginTop: 20,
    borderWidth: 1.5,
    borderColor: '#A7F3D0',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },

  envHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  envTitle: {
    fontSize: 17,
    fontWeight: '900',
    color: '#059669',
    marginLeft: 8,
  },

  envRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
  },

  envLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  envIcon: {
    fontSize: 22,
    marginRight: 10,
  },

  envLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#475569',
  },

  envValue: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0F172A',
  },

  envNote: {
    marginTop: 8,
    textAlign: 'center',
    color: '#64748B',
    fontSize: 12,
    lineHeight: 18,
  },
  /* =========================
   OIL PRICE SCREEN (PREMIUM UI)
   ========================= */

oilCardContent: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
},

oilName: {
  fontSize: 16,
  fontWeight: '800',
  color: '#0F172A',
},

oilPriceGreen: {
  fontSize: 22,
  fontWeight: '900',
  color: '#10B981',
},

oilPriceBlue: {
  fontSize: 22,
  fontWeight: '900',
  color: '#3B82F6',
},

oilPriceYellow: {
  fontSize: 22,
  fontWeight: '900',
  color: '#F59E0B',
},

oilPriceRed: {
  fontSize: 22,
  fontWeight: '900',
  color: '#EF4444',
},

updateText: {
  textAlign: 'center',
  marginTop: 20,
  fontSize: 13,
  fontWeight: '600',
  color: '#64748B',
},

/* Card สีแต่ละประเภท */
oilCardGreen: {
  backgroundColor: '#ECFDF5',
  borderRadius: 20,
  padding: 6,
  marginBottom: 14,
  shadowColor: '#10B981',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.08,
  shadowRadius: 10,
  elevation: 3,
  borderWidth: 1,
  borderColor: '#D1FAE5',
},

oilCardBlue: {
  backgroundColor: '#EFF6FF',
  borderRadius: 20,
  padding: 6,
  marginBottom: 14,
  shadowColor: '#3B82F6',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.08,
  shadowRadius: 10,
  elevation: 3,
  borderWidth: 1,
  borderColor: '#DBEAFE',
},

oilCardYellow: {
  backgroundColor: '#FFFBEB',
  borderRadius: 20,
  padding: 6,
  marginBottom: 14,
  shadowColor: '#F59E0B',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.08,
  shadowRadius: 10,
  elevation: 3,
  borderWidth: 1,
  borderColor: '#FEF3C7',
},

oilCardRed: {
  backgroundColor: '#FEF2F2',
  borderRadius: 20,
  padding: 6,
  marginBottom: 14,
  shadowColor: '#EF4444',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.08,
  shadowRadius: 10,
  elevation: 3,
  borderWidth: 1,
  borderColor: '#FECACA',
},
});

export default styles;