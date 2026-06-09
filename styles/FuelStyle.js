import { StyleSheet } from 'react-native';

const COLORS = {
  primary: '#4F46E5',      // Indigo ไฮไลท์หลัก
  background: '#F8FAFC',   // Slate 50 ขาวนวล
  white: '#FFFFFF',
  textDark: '#0F172A',     // Slate 900
  textGray: '#475569',     // Slate 600
  subtitle: '#E2E8F0',

  blue: '#3B82F6',
  orange: '#F59E0B',
  green: '#10B981',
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
    paddingHorizontal: 20,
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
    paddingVertical: 36,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    shadowColor: COLORS.primary,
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
    width: '48%',
    marginBottom: 16,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },

  cardContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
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
    shadowColor: '#EF4444',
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
   * SUMMARY SCREEN
   * ========================= */
  summaryCard: {
    borderRadius: 20,
    backgroundColor: COLORS.white,
    marginBottom: 16,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  bold: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textDark,
  },

  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 14,
  },

  personText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textGray,
  },

  personValue: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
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
    color: '#94A3B8',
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
   * FUEL CALC SCREEN (COMMON)
   * ========================= */
  space: { marginBottom: 24 },

  label: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textDark,
    marginBottom: 12,
  },

  input: {
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    backgroundColor: COLORS.white,
    color: COLORS.textDark,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },

  /* =========================
   * NEW CUSTOM FUEL GRID SELECTOR
   * ========================= */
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

  /* =========================
   * RESULT CARD
   * ========================= */
  resultCard: {
    backgroundColor: '#EEF2FF',
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#E0E7FF',
    marginTop: 10,
    paddingVertical: 16,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },

  resultTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4F46E5',
    letterSpacing: 0.5,
    marginBottom: 6,
    textTransform: 'uppercase',
  },

  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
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
});

export default styles;