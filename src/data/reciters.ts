export type Reciter = {
  id: string;
  ar: string;
  latin: string;
  style: 'murattal' | 'mujawwad' | 'muallim' | null;
};

// Launch order. Sheikh Maher Al-Muaiqly comes first everywhere.
export const RECITERS = [
  { id: 'maher-muaiqly', ar: 'ماهر المعيقلي', latin: 'Maher Al-Muaiqly', style: 'murattal' },
  { id: 'husary', ar: 'محمود خليل الحصري', latin: 'Mahmoud Khalil Al-Husary', style: 'murattal' },
  {
    id: 'abdulbasit',
    ar: 'عبد الباسط عبد الصمد',
    latin: 'Abdul Basit Abdul Samad',
    style: 'murattal',
  },
  {
    id: 'abdulbasit-mujawwad',
    ar: 'عبد الباسط عبد الصمد',
    latin: 'Abdul Basit Abdul Samad',
    style: 'mujawwad',
  },
  {
    id: 'husary-muallim',
    ar: 'محمود خليل الحصري',
    latin: 'Mahmoud Khalil Al-Husary',
    style: 'muallim',
  },
  { id: 'alafasy', ar: 'مشاري راشد العفاسي', latin: 'Mishary Rashid Alafasy', style: null },
  { id: 'sudais', ar: 'عبد الرحمن السديس', latin: 'Abdul Rahman Al-Sudais', style: null },
  { id: 'shuraim', ar: 'سعود الشريم', latin: 'Saud Al-Shuraim', style: null },
  {
    id: 'minshawi',
    ar: 'محمد صديق المنشاوي',
    latin: 'Muhammad Siddiq Al-Minshawi',
    style: 'murattal',
  },
  {
    id: 'minshawi-mujawwad',
    ar: 'محمد صديق المنشاوي',
    latin: 'Muhammad Siddiq Al-Minshawi',
    style: 'mujawwad',
  },
  { id: 'dosari', ar: 'ياسر الدوسري', latin: 'Yasser Al-Dosari', style: null },
  { id: 'ghamdi', ar: 'سعد الغامدي', latin: 'Saad Al-Ghamdi', style: null },
  { id: 'ajmi', ar: 'أحمد العجمي', latin: 'Ahmad Al-Ajmi', style: null },
  { id: 'hudhaify', ar: 'علي الحذيفي', latin: 'Ali Al-Hudhaify', style: null },
  { id: 'basfar', ar: 'عبد الله بصفر', latin: 'Abdullah Basfar', style: null },
  {
    id: 'husary-mujawwad',
    ar: 'محمود خليل الحصري',
    latin: 'Mahmoud Khalil Al-Husary',
    style: 'mujawwad',
  },
] as const satisfies readonly Reciter[];

export type ReciterId = (typeof RECITERS)[number]['id'];
export const DEFAULT_RECITER: ReciterId = 'maher-muaiqly';

export function reciterById(id: string) {
  return RECITERS.find((r) => r.id === id) ?? RECITERS[0];
}
